import { db } from './firebase-admin';

export interface SiteSettings {
  googleTagId: string;
}

const DEFAULT_SETTINGS: SiteSettings = {
  googleTagId: 'AW-17928051440',
};

/**
 * Mengambil pengaturan situs dari Firestore secara aman.
 * Jika database tidak tersedia atau terjadi kesalahan akses (misal: token refresh error),
 * fungsi ini akan mengembalikan pengaturan bawaan (fallback).
 */
export async function getSiteSettings(): Promise<SiteSettings> {
  // Jika database tidak terinisialisasi, langsung gunakan default
  if (!db) {
    return DEFAULT_SETTINGS;
  }

  try {
    // Lakukan pengambilan dokumen. Ini adalah titik di mana error gRPC/Metadata biasanya terjadi.
    const doc = await db.collection('settings').doc('config').get();
    
    if (doc && doc.exists) {
      const data = doc.data();
      if (data && data.googleTagId) {
        return {
          googleTagId: data.googleTagId,
        };
      }
    }
  } catch (error) {
    // Log sebagai peringatan, jangan biarkan melempar error ke RootLayout yang akan menyebabkan crash fatal.
    console.warn('Unable to fetch dynamic site settings, falling back to defaults:', error instanceof Error ? error.message : 'Unknown error');
  }

  return DEFAULT_SETTINGS;
}

export async function updateSiteSettings(settings: Partial<SiteSettings>) {
  if (!db) throw new Error('Database connection not established.');
  
  try {
    await db.collection('settings').doc('config').set(settings, { merge: true });
  } catch (error) {
    console.error('Failed to update site settings in Firestore:', error);
    throw error;
  }
}
