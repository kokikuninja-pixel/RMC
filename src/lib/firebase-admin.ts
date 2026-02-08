import * as admin from 'firebase-admin';

// This guard ensures that we only initialize the app once.
// It's crucial for serverless environments like Next.js API routes.
if (!admin.apps.length) {
  try {
    const serviceAccountJson = process.env.FIREBASE_ADMIN_CONFIG;
    if (!serviceAccountJson) {
      throw new Error('FIREBASE_ADMIN_CONFIG environment variable is not set.');
    }

    const serviceAccount = JSON.parse(serviceAccountJson);

    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
    });
    console.log('Firebase Admin SDK initialized successfully.');
  } catch (error) {
    console.error('Firebase Admin SDK initialization error:', error);
    // Depending on your error handling strategy, you might want to
    // re-throw the error or handle it gracefully.
  }
}

// Export the initialized admin SDK's firestore and auth instances.
export const db = admin.firestore();
export const auth = admin.auth();
