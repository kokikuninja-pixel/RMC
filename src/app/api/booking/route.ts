import { NextResponse } from 'next/server';
import { z } from 'zod';
import { db } from '@/lib/firebase-admin';
import { rentalFormSchema } from '@/lib/validation';
import { Timestamp } from 'firebase-admin/firestore';

// This is the main API endpoint for handling booking submissions.
export async function POST(request: Request) {
  try {
    // 1. Parse and validate the incoming request body.
    const body = await request.json();
    const validatedData = rentalFormSchema.parse(body);

    // 2. Destructure the validated data to structure it for Firestore.
    const {
      name,
      phone,
      ktp,
      sim,
      email,
      ktpOrigin,
      currentDomicile,
      workLocation,
      workDuration,
      desiredMotor,
      rentalStartDate,
      rentalStartTime,
      rentalEndDate,
      rentalEndTime,
      unitCount,
      personCount,
      usagePurpose,
      destination,
    } = validatedData;
    
    // The user-provided payload specified a `branchCode`.
    // We'll use a hardcoded value for now as the app is single-branch.
    const branchId = "cengkareng";

    // 3. Create the submission document in the format specified.
    const submission = {
      branchId: branchId,
      customer: {
        name,
        phone,
        email,
        ktp,
        sim,
        ktpOrigin,
        currentDomicile,
        workLocation,
        workDuration: workDuration || null,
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
      },
      status: 'PENDING',
      source: 'landing-page',
      createdAt: Timestamp.now(),
    };

    // 4. Add the new document to the 'submissions' collection in Firestore.
    const submissionRef = await db.collection('submissions').add(submission);

    // 5. Return a success response.
    return NextResponse.json(
      { message: 'Submission created successfully', id: submissionRef.id },
      { status: 201 }
    );
  } catch (error) {
    // Handle validation errors from Zod.
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid data provided.', details: error.errors },
        { status: 400 }
      );
    }
    
    // Handle other potential errors (e.g., Firestore connection issues).
    console.error('API Error:', error);
    return NextResponse.json(
      { error: 'An internal server error occurred.' },
      { status: 500 }
    );
  }
}
