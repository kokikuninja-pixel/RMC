export interface SiteSettings {
  googleTagId: string;
}

/**
 * Google Ads / Tag ID — hardcoded untuk frontend-only.
 * Sebelumnya bisa di-override via Firestore; fallback default tetap dipakai.
 */
const DEFAULT_SETTINGS: SiteSettings = {
  googleTagId: 'AW-17928051440',
};

export function getSiteSettings(): SiteSettings {
  return DEFAULT_SETTINGS;
}
