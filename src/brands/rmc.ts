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
  tagline: 'Sewa motor dekat Bandara Soetta — cepat, aman, siap pakai.',
  description:
    'Sewa motor di Cengkareng dekat Bandara Soekarno-Hatta. RMC siap antar-jemput, armada Vario Scoopy Aerox, syarat mudah, gratis helm & jas hujan. Tersedia juga hotel transit.',
  siteUrl: 'https://rentalmotorbandarasoetta.com',
  whatsappNumber: '6285280745696',
  gtmId: 'GTM-MTS7J38X',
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
  // Palette sampled from public/brands/rmc/logo-rmc.png
  // Black #0A0A0A · Cream #F8F8E8 · Gold #F8D028
  theme: {
    background: '60 53% 94%',
    foreground: '0 0% 4%',
    primary: '48.5 93.7% 56.5%',
    primaryForeground: '0 0% 4%',
    muted: '60 25% 90%',
    mutedForeground: '0 0% 35%',
    border: '60 20% 85%',
    ring: '48.5 93.7% 56.5%',
    radius: '0.625rem',
    fontSans: 'Inter',
    fontDisplay: 'Plus Jakarta Sans',
  },
};
