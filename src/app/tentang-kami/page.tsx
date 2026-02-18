import { ArrowLeft, MapPin, ShieldCheck, Clock, Star, Building2, Bike } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Tentang RMC | Solusi Sewa Motor & Hotel Transit Cengkareng',
  description: 'Kenali RMC lebih dekat. Kami adalah penyedia jasa sewa motor matic terpercaya dan layanan hotel transit strategis di dekat Bandara Internasional Soekarno-Hatta, Cengkareng.',
  alternates: {
    canonical: '/tentang-kami',
  },
};

export default function TentangKamiPage() {
  const values = [
    {
      icon: ShieldCheck,
      title: "Keamanan Terjamin",
      description: "Semua armada kami dirawat rutin dan dilengkapi dengan asuransi serta perlengkapan standar SNI."
    },
    {
      icon: Clock,
      title: "Layanan 24 Jam",
      description: "Tim kami siap membantu kebutuhan mobilitas dan istirahat Anda kapan saja, terutama bagi penumpang bandara."
    },
    {
      icon: Star,
      title: "Kualitas Prima",
      description: "Hanya menyediakan motor matic keluaran terbaru yang irit, lincah, dan sangat nyaman dikendarai."
    }
  ];

  return (
    <div className="bg-background text-foreground min-h-screen">
      <div className="container mx-auto max-w-screen-xl px-4 py-12 md:py-24">
        
        {/* Breadcrumb & Header */}
        <div className="mb-12 text-center">
          <Link href="/" className="text-sm text-muted-foreground hover:text-primary mb-4 inline-flex items-center">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Kembali ke Halaman Utama
          </Link>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tighter mb-4">Tentang RMC</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Partner mobilitas dan istirahat terpercaya Anda di gerbang internasional Indonesia.
          </p>
        </div>

        {/* Vision & Mission Section */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          <div className="relative aspect-video lg:aspect-square rounded-2xl overflow-hidden shadow-2xl border-4 border-primary/20">
            <Image
              src="/images/rmc.png"
              alt="RMC Team & Office"
              fill
              className="object-contain p-8 bg-secondary/20"
              data-ai-hint="business office"
            />
          </div>
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-primary">Lebih Dari Sekadar Rental Motor</h2>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Berawal dari kebutuhan akan transportasi yang praktis di area padat Cengkareng, <strong>RMC (Rental Motor Cengkareng)</strong> hadir sebagai solusi bagi wisatawan, pebisnis, maupun warga lokal. 
            </p>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Kami memahami bahwa waktu sangat berharga, terutama bagi Anda yang memiliki jadwal penerbangan di <strong>Bandara Internasional Soekarno-Hatta</strong>. Itulah mengapa kami memposisikan diri sangat strategis di Rawa Bokor, memberikan akses tercepat untuk sewa motor maupun istirahat sejenak di <strong>Hotel Transit</strong> kami.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <div className="flex items-center gap-2 bg-secondary/30 px-4 py-2 rounded-full border border-primary/20">
                <Bike className="h-5 w-5 text-primary" />
                <span className="font-semibold text-sm">Sewa Motor Matic</span>
              </div>
              <div className="flex items-center gap-2 bg-secondary/30 px-4 py-2 rounded-full border border-primary/20">
                <Building2 className="h-5 w-5 text-primary" />
                <span className="font-semibold text-sm">Hotel Transit</span>
              </div>
            </div>
          </div>
        </div>

        {/* Values Grid */}
        <div className="mb-24">
          <h2 className="text-3xl font-bold text-center mb-12">Mengapa Memilih RMC?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="bg-card border-2 hover:border-primary/50 transition-all duration-300">
                <CardContent className="p-8 text-center space-y-4">
                  <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                    <value.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Location Highlight */}
        <Card className="bg-secondary/20 border-primary/20 overflow-hidden">
          <div className="grid lg:grid-cols-2">
            <div className="p-8 md:p-12 space-y-6">
              <div className="inline-flex items-center gap-2 text-primary font-bold uppercase tracking-wider text-sm">
                <MapPin className="h-4 w-4" />
                Lokasi Strategis
              </div>
              <h2 className="text-3xl font-bold">Hanya Selangkah dari Bandara</h2>
              <p className="text-muted-foreground text-lg">
                Terletak di Perumahan Taman Mahkota, Rawa Bokor. Kami adalah titik jemput dan istirahat paling ideal bagi Anda yang baru mendarat atau akan berangkat dari Bandara Soekarno-Hatta.
              </p>
              <div className="space-y-4 text-sm md:text-base">
                <p className="flex items-start gap-3">
                  <span className="font-bold text-primary">Alamat:</span>
                  <span>Perumahan Taman Mahkota Blok B3 Kelurahan Benda, Kecamatan Benda, Rawa Bokor, Cengkareng, Kota Tangerang, Banten 15125</span>
                </p>
              </div>
              <Button asChild size="lg" className="w-full md:w-auto">
                <Link href="https://maps.app.goo.gl/anfaDZdjn5nwQwRL9" target="_blank">Lihat di Google Maps</Link>
              </Button>
            </div>
            <div className="relative h-[300px] lg:h-auto grayscale hover:grayscale-0 transition-all duration-700">
               <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.9696958440333!2d106.6579603759368!3d-6.134591460233748!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e6a02061244307b%3A0x63578330113c4a21!2sRental%20Motor%20Cengkareng%20(RMC)!5e0!3m2!1sen!2sid!4v1722334547946!5m2!1sen!2sid"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                title="Peta Lokasi RMC"
              ></iframe>
            </div>
          </div>
        </Card>

        {/* Final CTA */}
        <div className="mt-24 text-center space-y-8">
          <h2 className="text-4xl font-extrabold tracking-tight">Siap Untuk Perjalanan Yang Lebih Mudah?</h2>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="text-lg px-12">
              <Link href="/booking">Sewa Motor Sekarang</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-lg px-12">
              <Link href="/armada">Lihat Pilihan Armada</Link>
            </Button>
          </div>
        </div>

      </div>
    </div>
  );
}
