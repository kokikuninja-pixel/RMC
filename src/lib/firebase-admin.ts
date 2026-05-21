import * as admin from 'firebase-admin';

/**
 * Menginisialisasi Firebase Admin SDK secara aman.
 * Mencoba memuat kredensial dari variabel lingkungan FIREBASE_ADMIN_CONFIG.
 * Jika tidak ada, mencoba menggunakan Application Default Credentials (ADC).
 */
if (!admin.apps.length) {
  try {
    const serviceAccountJson = process.env.FIREBASE_ADMIN_CONFIG;
    
    if (serviceAccountJson) {
      const serviceAccount = JSON.parse(serviceAccountJson);
      admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
      });
    } else {
      // Mencoba inisialisasi default (ADC) - Berguna untuk App Hosting
      // Gunakan try-catch ekstra di sini karena initializeApp() bisa melempar error di lingkungan tertentu
      try {
        admin.initializeApp();
      } catch (e) {
        console.warn('Firebase Admin default initialization failed. Firestore operations may fail.');
      }
    }
  } catch (error) {
    console.error('Firebase Admin SDK setup error:', error);
  }
}

// Inisialisasi db dengan aman. Jika firestore() dipanggil dan gagal (misal: plugin metadata error), 
// kita tangkap agar tidak menyebabkan crash fatal saat modul dimuat.
let firestoreDb: admin.firestore.Firestore | null = null;
try {
  if (admin.apps.length > 0) {
    firestoreDb = admin.firestore();
  }
} catch (e) {
  console.warn('Firestore service initialization failed.');
}

export const db = firestoreDb;
export const auth = admin.apps.length ? admin.auth() : null;
