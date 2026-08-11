import type { BrandConfig } from './types';

/**
 * RMJP — Rental Motor Jakarta Pusat
 * Cloned from RMB template. Layout/IA must stay identical to RMB.
 * Identity + tracking pulled from the previous RMJP site.
 */
export const rmjpBrand: BrandConfig = {
  id: 'rmjp',
  shortName: 'RMJP',
  legalName: 'PT Rental Motor Jakarta Perkasa',
  city: 'Jakarta',
  tagline: 'Your Freedom to Explore Starts Here.',
  description:
    'Sewa motor matic di Jakarta Pusat dengan mudah dan cepat. Harga terjangkau, layanan terpercaya, unit siap pakai. Antar jemput area Jakarta. Pesan sekarang!',
  siteUrl: 'https://rentalmotorjktrmjp.com',
  whatsappNumber: '6285189976267',
  gtmId: 'GTM-KQMLGLZM',
  adsId: 'AW-16854981726',
  logoPath: '/brands/rmjp/logo-rmjp.webp',
  // Reuse shared hero until RMJP-specific OG/hero assets are prepared
  ogImagePath: '/images/hero1.webp',
  social: {
    instagram: 'https://www.instagram.com/rentalmotorjakartapusatrmjp/',
    tiktok: 'https://www.tiktok.com/@rentalmotorjakart2',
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
  // Empty until Jakarta SEO pages exist (avoid sitemap → 404).
  // Planned: Menteng, Monas, Thamrin, Gambir, Kemayoran, SCBD, Cengkareng, Soetta.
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
      'Weekday kantor & weekend liburan unit cepat ludes. Amankan motor favorit Anda sekarang sebelum penuh.',
    primaryCta: 'Pesan Sekarang',
    secondaryCta: 'Chat WhatsApp',
    footnote: 'Respon cepat via WhatsApp · Antar jemput Jakarta',
  },
  business: {
    // Confirm exact street with owner — coords match current Google Maps pin.
    streetAddress: 'Menteng, Jakarta Pusat',
    addressLocality: 'Jakarta Pusat',
    addressRegion: 'DKI Jakarta',
    postalCode: '10310',
    addressCountry: 'ID',
    latitude: -6.168133,
    longitude: 106.841649,
    openingHours: 'Mo-Su 05:00-21:30',
    priceRange: 'Rp60.000+',
  },
  // Keep RMB visual system first (Ads parity). Swap to emerald later if needed.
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
