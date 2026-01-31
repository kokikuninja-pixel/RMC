
import { GoogleTagManager } from '@next/third-parties/google';
import type {Metadata} from 'next';
import { Montserrat, Roboto } from 'next/font/google';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { FloatingActionButton } from '@/components/floating-action-button';
import { cn } from '@/lib/utils';
import Script from 'next/script';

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
    default: 'RMC | Sewa Motor Murah & Terpercaya di Cengkareng',
    template: `%s | RMC`,
  },
  description: 'Sewa motor di Cengkareng? RMC solusinya. Armada terbaru (Vario, Scoopy, Aerox), harga murah. Syarat mudah, gratis helm & jas hujan. Rental motor terdekat dari Bandara Soekarno-Hatta.',
  keywords: [
    'sewa motor cengkareng',
    'rental motor cengkareng',
    'sewa motor terdekat cengkareng',
    'rental motor terdekat cengkareng',
    'sewa motor harian cengkareng',
    'rental motor murah cengkareng',
    'sewa motor matic cengkareng',
    'sewa motor dekat bandara soekarno hatta',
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
    title: 'RMC | Sewa Motor Murah & Terpercaya di Cengkareng',
    description: 'Sewa motor di Cengkareng? RMC solusinya. Armada terbaru (Vario, Scoopy, Aerox), harga murah. Syarat mudah, gratis helm & jas hujan. Pesan sekarang!',
    url: siteUrl,
    siteName: 'RMC',
    images: [
      {
        url: '/images/logo-nethen-new1.png',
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
    title: 'RMC | Sewa Motor Murah & Terpercaya di Cengkareng',
    description: 'Sewa motor di Cengkareng? RMC solusinya. Armada terbaru (Vario, Scoopy, Aerox), harga murah. Syarat mudah, gratis helm & jas hujan. Pesan sekarang!',
    images: ['/images/logo-nethen-new1.png'],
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
  image: `${siteUrl}/images/logo-nethen-new1.png`,
  '@id': siteUrl,
  url: siteUrl,
  telephone: '+6287738908578',
  priceRange: 'Rp 60.000 - Rp 180.000',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Jl. Daan Mogot',
    addressLocality: 'Cengkareng',
    addressRegion: 'Jakarta Barat',
    postalCode: '11730',
    addressCountry: 'ID',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: -6.1475,
    longitude: 106.7433,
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" data-scroll-behavior="smooth">
      <head>
        <link rel="icon" href="/images/logo-nethen-new1.png" type="image/png" />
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
        <GoogleTagManager gtmId="s" />
        <Header />
        <main className="flex-1 pt-20 md:pt-24">{children}</main>
        <Footer />
        <Toaster />
        <FloatingActionButton />
      </body>
    </html>
  );
}
