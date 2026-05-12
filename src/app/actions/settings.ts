'use server';

import { updateSiteSettings } from '@/lib/settings';
import { revalidatePath } from 'next/cache';

export async function saveGoogleTagId(id: string) {
  try {
    await updateSiteSettings({ googleTagId: id });
    revalidatePath('/');
    return { success: true };
  } catch (error) {
    console.error('Failed to save settings:', error);
    return { success: false, error: 'Gagal menyimpan pengaturan.' };
  }
}
