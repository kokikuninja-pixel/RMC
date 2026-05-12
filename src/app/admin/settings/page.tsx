'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Save, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { saveGoogleTagId } from '@/app/actions/settings';

export default function AdminSettingsPage() {
  const [tagId, setTagId] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    // Fetch current settings on load
    const fetchSettings = async () => {
        // In a real app, we'd fetch this from a server action or API
        // For now, it will use the default until saved
    };
    fetchSettings();
  }, []);

  const handleSave = async () => {
    if (!tagId.trim()) {
      toast({
        variant: 'destructive',
        title: 'ID Tidak Valid',
        description: 'ID Google Tag tidak boleh kosong.',
      });
      return;
    }

    setIsLoading(true);
    const result = await saveGoogleTagId(tagId);
    setIsLoading(false);

    if (result.success) {
      toast({
        title: 'Berhasil',
        description: 'Pengaturan Google Tag telah diperbarui.',
      });
    } else {
      toast({
        variant: 'destructive',
        title: 'Gagal',
        description: result.error,
      });
    }
  };

  return (
    <div className="container mx-auto max-w-2xl px-4 py-12 md:py-24">
      <div className="mb-8">
        <Link href="/" className="text-sm text-muted-foreground hover:text-primary mb-4 inline-flex items-center">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Kembali ke Beranda
        </Link>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-bold">Pengaturan Website</CardTitle>
          <CardDescription>
            Kelola ID pihak ketiga seperti Google Analytics atau Google Tag Manager secara dinamis.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="gtm-id">Google Tag ID / Measurement ID</Label>
            <Input
              id="gtm-id"
              placeholder="Contoh: AW-123456789 atau G-ABCDEF123"
              value={tagId}
              onChange={(e) => setTagId(e.target.value)}
            />
            <p className="text-xs text-muted-foreground">
              ID ini akan digunakan untuk melacak konversi dan analitik di seluruh halaman situs.
            </p>
          </div>

          <Button onClick={handleSave} disabled={isLoading} className="w-full">
            {isLoading ? (
              <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Menyimpan...</>
            ) : (
              <><Save className="mr-2 h-4 w-4" /> Simpan Pengaturan</>
            )}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
