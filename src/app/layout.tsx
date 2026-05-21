import { GoogleAnalytics, GoogleTagManager } from '@next/third-parties/google';
import type {Metadata} from 'next';
import { Montserrat, Roboto } from 'next/font/google';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { FloatingActionButton } from '@/components/floating-action-button';
import { cn } from '@/lib/utils';
import Script from 'next/script';
import { getSiteSettings } from '@/lib/settings';

const siteUrl = 'https://rentamotorcengkareng.com';

const fontHeadline = Montserrat({
  subsets: ['latin'],
  weight: ['700', '800'],
  variable: '--font-headline',
});

const fontBody = Roboto({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-body',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'RMC | Sewa Motor & Hotel Transit Dekat Bandara Cengkareng',
    template: `%s | RMC`,
  },
  description: 'Sewa motor di Cengkareng? RMC solusinya. Armada terbaru (Vario, Scoopy, Aerox), harga murah. Syarat mudah, gratis helm & jas hujan. Rental motor terdekat dari Bandara Soekarno-Hatta. Kami juga menyediakan layanan hotel transit.',
  keywords: [
    'sewa motor cengkareng',
    'rental motor cengkareng',
    'sewa motor terdekat cengkareng',
    'rental motor terdekat cengkareng',
    'sewa motor harian cengkareng',
    'rental motor murah cengkareng',
    'sewa motor matic cengkareng',
    'sewa motor dekat bandara soekarno hatta',
    'rental motor dekat bandara soekarno hatta',
    'hotel transit cengkareng',
    'hotel transit dekat bandara soekarno hatta',
    'rental motor daan mogot',
    'sewa motor syarat mudah',
    'sewa motor vario cengkareng',
    'sewa motor scoopy cengkareng',
    'sewa motor aerox cengkareng',
    'rmc',
    'rental motor cengkareng',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'RMC | Sewa Motor & Hotel Transit Dekat Bandara Cengkareng',
    description: 'Sewa motor & cari hotel transit di Cengkareng? RMC solusinya. Armada terbaru, harga murah, dekat Bandara Soekarno-Hatta. Pesan sekarang!',
    url: siteUrl,
    siteName: 'RMC',
    images: [
      {
        url: '/images/rmc.png',
        width: 512,
        height: 512,
        alt: 'Logo RMC Motor Cengkareng',
      },
    ],
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'RMC | Sewa Motor & Hotel Transit Dekat Bandara Cengkareng',
    description: 'Sewa motor & cari hotel transit di Cengkareng? RMC solusinya. Armada terbaru, harga murah, dekat Bandara Soekarno-Hatta. Pesan sekarang!',
    images: ['/images/rmc.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'RMC - Rental Motor Cengkareng',
  image: `${siteUrl}/images/rmc.png`,
  '@id': siteUrl,
  url: siteUrl,
  telephone: '+6285280745696',
  priceRange: 'Rp 60.000 - Rp 180.000',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Perumahan Taman Mahkota Blok B3, Rawa Bokor',
    addressLocality: 'Tangerang',
    addressRegion: 'Banten',
    postalCode: '15125',
    addressCountry: 'ID',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: -6.1345914,
    longitude: 106.6579603,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '05:00',
      closes: '21:30',
    },
  ],
  review: {
    '@type': 'Review',
    reviewRating: {
      '@type': 'Rating',
      ratingValue: '4.9',
      bestRating: '5',
    },
    author: {
      '@type': 'Person',
      name: 'Pelanggan Google',
    },
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getSiteSettings();
  const isGTM = settings.googleTagId.startsWith('GTM-');

  return (
    <html lang="id" data-scroll-behavior="smooth">
      <head>
        <link rel="icon" href="/images/rmc.png" type="image/png" />
        <Script
          id="json-ld-structured-data"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={cn(
        "font-body antialiased",
        fontHeadline.variable,
        fontBody.variable
        )}>
        {isGTM ? (
          <GoogleTagManager gtmId={settings.googleTagId} />
        ) : (
          <GoogleAnalytics gaId={settings.googleTagId} />
        )}
        <Header />
        <main className="flex-1 pt-20 md:pt-24">{children}</main>
        <Footer />
        <Toaster />
        <FloatingActionButton />
      </body>
    </html>
  );
}
