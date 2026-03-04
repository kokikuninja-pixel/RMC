import { NextResponse } from 'next/server';
import { z } from 'zod';
import { db } from '@/lib/firebase-admin';
import { rentalFormSchema } from '@/lib/validation';
import { Timestamp } from 'firebase-admin/firestore';
import { summarizeOrderForWhatsApp } from '@/ai/flows/summarize-order-whatsapp';
import { format } from 'date-fns';

export async function POST(request: Request) {
  try {
    // Ensure database is available
    if (!db) {
      throw new Error('Database connection not established.');
    }

    const body = await request.json();
    const validatedData = rentalFormSchema.parse(body);

    const {
      name,
      phone,
      ktp,
      email,
      currentDomicile,
      workLocation,
      socialMediaPlatform,
      socialMediaUsername,
      sourceOfInformation,
      previousCustomer,
      previousInvoice,
      
      desiredMotor,
      rentalStartDate,
      rentalStartTime,
      rentalEndDate,
      rentalEndTime,
      
      pickupMethod,
      deliveryAddress,

      unitCount,
      personCount,
      usagePurpose,
      destination,
    } = validatedData;
    
    const branchId = "cengkareng";

    const submission = {
      branchId,
      customer: {
        name,
        phone,
        email: email || null,
        ktp: ktp || null,
        currentDomicile: currentDomicile || null,
        workLocation: workLocation || null,
        socialMedia: {
          platform: socialMediaPlatform || null,
          username: socialMediaUsername || null,
        },
        isReturning: previousCustomer === 'yes',
        previousInvoice: previousInvoice || null,
      },
      request: {
        desiredMotor,
        rentalStartDate: Timestamp.fromDate(new Date(rentalStartDate)),
        rentalStartTime,
        rentalEndDate: Timestamp.fromDate(new Date(rentalEndDate)),
        rentalEndTime,
        unitCount,
        personCount,
        usagePurpose,
        destination,
        pickupMethod,
        deliveryAddress: deliveryAddress || null,
      },
      status: 'PENDING',
      source: sourceOfInformation,
      createdAt: Timestamp.now(),
    };

    // Save to Firestore
    const submissionRef = await db.collection('submissions').add(submission);

    // Generate WhatsApp Summary using AI
    const { summary } = await summarizeOrderForWhatsApp({
      previousCustomer,
      name,
      phone,
      email,
      ktp,
      currentDomicile,
      workLocation,
      desiredMotor,
      rentalStartDate: format(new Date(rentalStartDate), 'dd MMM yyyy'),
      rentalStartTime,
      rentalEndDate: format(new Date(rentalEndDate), 'dd MMM yyyy'),
      rentalEndTime,
      unitCount,
      personCount,
      pickupMethod,
      deliveryAddress,
      usagePurpose,
      destination,
      sourceOfInformation,
    });

    return NextResponse.json(
      { 
        message: 'Submission created successfully', 
        id: submissionRef.id,
        whatsappSummary: summary
      },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid data provided.', details: error.errors },
        { status: 400 }
      );
    }
    
    console.error('API Error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'An internal server error occurred.' },
      { status: 500 }
    );
  }
}
