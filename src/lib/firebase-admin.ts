import * as admin from 'firebase-admin';

// Initialize the app only if it hasn't been initialized yet.
if (!admin.apps.length) {
  try {
    const serviceAccountJson = process.env.FIREBASE_ADMIN_CONFIG;
    if (serviceAccountJson) {
      const serviceAccount = JSON.parse(serviceAccountJson);
      admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
      });
      console.log('Firebase Admin SDK initialized successfully.');
    } else {
      console.warn('FIREBASE_ADMIN_CONFIG is not set. Firebase Admin features might not work.');
    }
  } catch (error) {
    console.error('Firebase Admin SDK initialization error:', error);
  }
}

// We export the db and auth but handle the case where the app might not be initialized
// (e.g., during build time when environment variables are not yet present).
export const db = admin.apps.length ? admin.firestore() : null as unknown as admin.firestore.Firestore;
export const auth = admin.apps.length ? admin.auth() : null as unknown as admin.auth.Auth;
