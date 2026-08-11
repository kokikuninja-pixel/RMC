import type { Metadata } from 'next';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { MapPin, Phone, Clock, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { getBrand, getWhatsAppLink, getWhatsAppNumber } from '@/brands';

const brand = getBrand();
const { business } = brand;
const addressLine = `${business.streetAddress}, ${business.addressLocality}, ${business.addressRegion} ${business.postalCode}`;
const phoneDisplay = '0852-8074-5696';
const whatsappNumber = getWhatsAppNumber();

export const metadata: Metadata = {
  title: `Lokasi & Kontak | ${brand.shortName} Rental Motor ${brand.city}`,
  description: `Temukan lokasi ${brand.shortName} di ${brand.city}. Alamat: ${addressLine}. Hubungi ${phoneDisplay} via WhatsApp.`,
  alternates: {
    canonical: '/lokasi',
  },
};

export default function LokasiPage() {
  const googleMapsUrl =
    business.mapsEmbedUrl ||
    `https://www.google.com/maps?q=${business.latitude},${business.longitude}&z=17&output=embed`;
  const mapsShareUrl =
    business.mapsUrl ||
    `https://www.google.com/maps/search/?api=1&query=${business.latitude}%2C${business.longitude}`;
  const whatsappUrl = getWhatsAppLink();

  return (
    <>
      <Header />
      <main className="bg-background text-foreground">
        <div className="container mx-auto max-w-screen-xl px-4 py-16 md:py-24">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="font-display text-4xl md:text-5xl font-bold">Temukan Kami</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Kunjungi garasi kami di {brand.city} atau hubungi kami untuk layanan antar-jemput
              (termasuk area Bandara Soekarno-Hatta).
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-12 items-start">
            <div className="lg:col-span-2">
              <Card className="overflow-hidden shadow-lg">
                <div className="aspect-w-16 aspect-h-9">
                  <iframe
                    src={googleMapsUrl}
                    width="100%"
                    height="450"
                    style={{ border: 0 }}
                    allowFullScreen={false}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title={`Lokasi ${brand.legalName}`}
                  ></iframe>
                </div>
              </Card>
            </div>

            <div className="lg:col-span-1 space-y-8">
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <MapPin className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">Alamat Garasi</h3>
                      <p className="text-muted-foreground">{addressLine}</p>
                      <a
                        href={mapsShareUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                      >
                        Buka di Google Maps <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <Phone className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">Telepon / WhatsApp</h3>
                      <p className="text-muted-foreground font-bold">{phoneDisplay}</p>
                      <p className="text-muted-foreground text-sm">wa.me/{whatsappNumber}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <Clock className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">Jam Operasional</h3>
                      <p className="text-muted-foreground font-bold">05:00 - 21:00 WIB</p>
                      <p className="text-muted-foreground text-sm">Setiap Hari</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Button asChild size="lg" className="w-full">
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <Phone className="mr-2 h-5 w-5" /> Hubungi via WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
