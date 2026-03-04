import { NextResponse } from 'next/server';
import { z } from 'zod';
import { db } from '@/lib/firebase-admin';
import { rentalFormSchema } from '@/lib/validation';
import { Timestamp } from 'firebase-admin/firestore';
import { summarizeOrderForWhatsApp } from '@/ai/flows/summarize-order-whatsapp';
import { format } from 'date-fns';

export async function POST(request: Request) {
  try {
    // Pastikan koneksi database tersedia
    if (!db) {
      console.error('Firestore Database object is null. Check Firebase Admin initialization.');
      return NextResponse.json(
        { 
          error: 'Koneksi database gagal.', 
          details: 'Pastikan FIREBASE_ADMIN_CONFIG sudah disetel atau database Firestore sudah diaktifkan di Firebase Console.' 
        },
        { status: 500 }
      );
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
    
    // Default branch ID (dapat dikembangkan menjadi dinamis nantinya)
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

    // Simpan ke Firestore
    const submissionRef = await db.collection('submissions').add(submission);

    // Generate Ringkasan WhatsApp menggunakan AI Genkit
    const { summary } = await summarizeOrderForWhatsApp({
      previousCustomer,
      name,
      phone,
      email: email || '',
      ktp: ktp || '',
      currentDomicile: currentDomicile || '',
      workLocation: workLocation || '',
      desiredMotor,
      rentalStartDate: format(new Date(rentalStartDate), 'dd MMM yyyy'),
      rentalStartTime,
      rentalEndDate: format(new Date(rentalEndDate), 'dd MMM yyyy'),
      rentalEndTime,
      unitCount,
      personCount,
      pickupMethod,
      deliveryAddress: deliveryAddress || '',
      usagePurpose,
      destination,
      sourceOfInformation,
    });

    return NextResponse.json(
      { 
        message: 'Permintaan sewa berhasil dibuat', 
        id: submissionRef.id,
        whatsappSummary: summary
      },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Data yang diberikan tidak valid.', details: error.errors },
        { status: 400 }
      );
    }
    
    console.error('API Error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Terjadi kesalahan internal pada server.' },
      { status: 500 }
    );
  }
}
