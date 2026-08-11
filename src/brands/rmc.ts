import type { BrandConfig } from './types';

/**
 * RMC — Rental Motor Cengkareng
 * Cloned from RMB template. Layout/IA must stay identical to RMB.
 * Identity from previous RMC site (rentalmotorbandarasoetta.com).
 */
export const rmcBrand: BrandConfig = {
  id: 'rmc',
  shortName: 'RMC',
  legalName: 'RMC - Rental Motor Cengkareng',
  city: 'Cengkareng',
  tagline: 'Your Freedom to Explore Starts Here.',
  description:
    'Sewa motor di Cengkareng? RMC solusinya. Armada terbaru (Vario, Scoopy, Aerox), harga murah. Syarat mudah, gratis helm & jas hujan. Rental motor terdekat dari Bandara Soekarno-Hatta. Kami juga menyediakan layanan hotel transit.',
  siteUrl: 'https://rentalmotorbandarasoetta.com',
  whatsappNumber: '6285280745696',
  // Owner: buat GTM container lalu pindahkan Google Ads (AW-17928051440) ke dalam GTM.
  gtmId: '',
  adsId: 'AW-17928051440',
  logoPath: '/brands/rmc/logo-rmc.png',
  ogImagePath: '/brands/rmc/logo-rmc.png',
  social: {
    instagram: 'https://www.instagram.com/rentalmotorcengkareng/',
    tiktok: 'https://www.tiktok.com/@rentalmotorcengka7',
  },
  navLinks: [
    { href: '/armada', label: 'Armada' },
    { href: '/harga', label: 'Harga' },
    { href: '/galeri', label: 'Galeri' },
    { href: '/tentang-kami', label: 'Tentang Kami' },
    { href: '/lokasi', label: 'Lokasi' },
    { href: '/faq', label: 'FAQ' },
    { href: '/snk', label: 'S&K' },
  ],
  // Empty until Cengkareng SEO pages exist (avoid sitemap → 404).
  // Planned: Soetta, Daan Mogot, Kalideres, Puri Indah, Taman Palem, PIK, Grogol.
  seoLocations: [],
  homepageSections: [
    'Header',
    'Hero',
    'About',
    'Fleet',
    'Process',
    'Pricing',
    'Testimonials',
    'FAQ',
    'OrderForm (#pesan)',
    'CTA',
    'Footer',
    'FloatingWhatsApp',
    'PromoPopup',
  ],
  promoPopup: {
    enabled: true,
    delayMs: 12000,
    eyebrow: 'Unit terbatas hari ini',
    title: 'Pesan sekarang, keburu kehabisan!',
    description:
      'Bandara Soetta & area Cengkareng unit cepat ludes. Amankan motor favorit Anda sekarang sebelum penuh.',
    primaryCta: 'Pesan Sekarang',
    secondaryCta: 'Chat WhatsApp',
    footnote: 'Respon cepat via WhatsApp · Dekat Bandara Soekarno-Hatta',
  },
  business: {
    streetAddress:
      'Perumahan Taman Mahkota Blok B3 Kelurahan Benda, RT.003/RW.010, Rawa Bokor, Kecamatan Cengkareng',
    addressLocality: 'Kota Tangerang',
    addressRegion: 'Banten',
    postalCode: '15125',
    addressCountry: 'ID',
    latitude: -6.1345914,
    longitude: 106.6579603,
    // Sesuai jam operasional di Google Maps Business Profile
    openingHours: 'Mo-Su 05:00-21:00',
    priceRange: 'Rp60.000+',
    mapsUrl: 'https://share.google/CrqawsHPQWKbIeCw6',
    mapsEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.97!2d106.6579603!3d-6.1345914!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e6a033dffdbd753%3A0x14641409592ed445!2sRMC%20Rental%20Motor%20Cengkareng!5e0!3m2!1sid!2sid!4v1!5m2!1sid!2sid',
  },
  // Keep RMB visual system first (Ads parity). Recolor later if needed.
  theme: {
    background: '43 67% 96%',
    foreground: '80 24% 9%',
    primary: '43 100% 54%',
    primaryForeground: '80 24% 9%',
    muted: '43 33% 91%',
    mutedForeground: '0 0% 40%',
    border: '43 33% 91%',
    ring: '43 100% 54%',
    radius: '0.625rem',
    fontSans: 'Inter',
    fontDisplay: 'Plus Jakarta Sans',
  },
};
