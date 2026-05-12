'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/card';
import Link from 'next/link';
import { RotateCcw, Home } from 'lucide-react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error('Application Error:', error);
  }, [error]);

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <div className="rounded-full bg-destructive/10 p-6 mb-6">
        <RotateCcw className="h-12 w-12 text-destructive animate-spin-reverse" />
      </div>
      <h2 className="text-3xl font-extrabold tracking-tight mb-2">Waduh, ada kendala teknis!</h2>
      <p className="text-muted-foreground max-w-md mb-8">
        Sepertinya sistem kami sedang sangat sibuk (Rate Limit) atau terjadi gangguan koneksi. Silakan coba muat ulang halaman.
      </p>
      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={() => reset()}
          className="inline-flex items-center justify-center rounded-md bg-primary px-8 py-3 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90"
        >
          <RotateCcw className="mr-2 h-4 w-4" /> Coba Lagi
        </button>
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-md border border-input bg-background px-8 py-3 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground"
        >
          <Home className="mr-2 h-4 w-4" /> Kembali ke Beranda
        </Link>
      </div>
    </div>
  );
}
