import * as admin from 'firebase-admin';

/**
 * Menginisialisasi Firebase Admin SDK.
 * Mencoba memuat kredensial dari variabel lingkungan FIREBASE_ADMIN_CONFIG.
 * Jika tidak ada, mencoba menggunakan Application Default Credentials (ADC)
 * yang merupakan standar di lingkungan Google Cloud/Firebase App Hosting.
 */
if (!admin.apps.length) {
  try {
    const serviceAccountJson = process.env.FIREBASE_ADMIN_CONFIG;
    
    if (serviceAccountJson) {
      const serviceAccount = JSON.parse(serviceAccountJson);
      admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
      });
      console.log('Firebase Admin SDK initialized with Service Account.');
    } else {
      // Mencoba inisialisasi default (ADC) - Berguna untuk App Hosting
      admin.initializeApp();
      console.log('Firebase Admin SDK initialized with Default Credentials.');
    }
  } catch (error) {
    console.error('Firebase Admin SDK initialization error:', error);
  }
}

// Ekspor db dan auth dengan pengecekan apakah inisialisasi berhasil.
export const db = admin.apps.length ? admin.firestore() : null;
export const auth = admin.apps.length ? admin.auth() : null;
