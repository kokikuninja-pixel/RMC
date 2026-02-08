import { NextResponse } from 'next/server';
import { z } from 'zod';
import { db } from '@/lib/firebase-admin';
import { rentalFormSchema } from '@/lib/validation';
import { Timestamp } from 'firebase-admin/firestore';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validatedData = rentalFormSchema.parse(body);

    const {
      name,
      phone,
      ktp,
      sim,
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
        sim: sim || null,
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
        rentalStartDate: Timestamp.fromDate(rentalStartDate),
        rentalStartTime,
        rentalEndDate: Timestamp.fromDate(rentalEndDate),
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

    const submissionRef = await db.collection('submissions').add(submission);

    return NextResponse.json(
      { message: 'Submission created successfully', id: submissionRef.id },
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
      { error: 'An internal server error occurred.' },
      { status: 500 }
    );
  }
}
