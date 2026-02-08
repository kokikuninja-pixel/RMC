import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { Suspense } from 'react';
import type { Metadata } from 'next';

import { OrderForm } from '@/components/order-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export const metadata: Metadata = {
  title: 'Formulir Permintaan Sewa',
  description: 'Isi formulir untuk mengajukan permintaan sewa motor di RMC. Proses cepat dan mudah, tim kami akan segera menghubungi Anda.',
  alternates: {
    canonical: '/booking',
  },
};

export default function BookingPage() {
  return (
    <div className="bg-secondary text-secondary-foreground min-h-[calc(100vh-theme(height.14))]">
      <div className="container mx-auto max-w-4xl px-4 py-12 md:py-24">
        <div className="mb-8">
            <Link href="/" className="text-sm text-muted-foreground hover:text-primary mb-4 inline-flex items-center">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Kembali ke Halaman Utama
            </Link>
        </div>

        <Card className="bg-card">
            <CardHeader className="text-center">
              <CardTitle className="font-headline text-3xl md:text-4xl font-extrabold text-primary tracking-wider">
                Formulir Permintaan Sewa
              </CardTitle>
              <CardDescription className="text-secondary-foreground/80 pt-2 max-w-2xl mx-auto">
                Lengkapi 3 langkah mudah di bawah ini untuk mengirimkan permintaan sewa Anda. Tim kami akan segera merespon via WhatsApp.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-4 md:p-8">
              <Suspense fallback={<div className="w-full h-[888px] bg-muted/20 animate-pulse rounded-lg" />}>
                <OrderForm />
              </Suspense>
            </CardContent>
          </Card>
      </div>
    </div>
  );
}
