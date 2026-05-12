import { db } from './firebase-admin';

export interface SiteSettings {
  googleTagId: string;
}

const DEFAULT_SETTINGS: SiteSettings = {
  googleTagId: 'AW-17928051440',
};

export async function getSiteSettings(): Promise<SiteSettings> {
  if (!db) return DEFAULT_SETTINGS;

  try {
    const doc = await db.collection('settings').doc('config').get();
    if (doc.exists) {
      return doc.data() as SiteSettings;
    }
  } catch (error) {
    console.error('Error fetching site settings:', error);
  }

  return DEFAULT_SETTINGS;
}

export async function updateSiteSettings(settings: Partial<SiteSettings>) {
  if (!db) throw new Error('Database connection not established.');
  
  await db.collection('settings').doc('config').set(settings, { merge: true });
}
