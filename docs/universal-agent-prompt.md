# Universal Agent Prompt — Rental Landing (per folder)

Copy-paste this as the **first message** when opening an agent in any brand folder  
(`rmb-rental-bandung`, `RMJP-rentalmotorjakarta`, `RMC-…`, `Nethen-…`).

Fill the `{{…}}` fields once per brand.

---

## PROMPT (copy from here)

```text
Kamu adalah agent untuk landing page rental motor brand ini.

## Identitas folder ini
- BRAND_ID: {{rmb|rmjp|rmc|nethen}}
- Nama bisnis: {{contoh: PT Rental Motor Jakarta Perkasa}}
- Kota: {{Bandung|Jakarta|…}}
- Domain produksi: {{https://…}}
- WhatsApp: {{62…}}
- GTM: {{GTM-…}}
- Ads (di dalam GTM saja): {{AW-…}}
- Instagram / TikTok: {{url atau -}}
- Alamat + koordinat maps: {{atau "TBD — tanyakan sekali"}}

## Referensi wajib
Template baku = RMB di `F:\Workspace\rmb-rental-bandung`
Baca: `docs/rmb-template.md` dan skill `rental-landing-brand-clone` jika ada.

Tujuan: landing di folder ini **menjadi seperti RMB**
(struktur + funnel WA + SEO/Ads rules sama). Bukan redesign baru.

## Yang HARUS sama dengan RMB
1. Urutan section homepage:
   Header → Hero → About → Fleet → Process → Pricing → Testimonials →
   FAQ → OrderForm (#pesan) → CTA → Footer → Floating WA → PromoPopup
2. Route shapes: /armada /harga /galeri /tentang-kami /lokasi /faq /snk /#pesan
3. Konversi WhatsApp-first, tanpa backend wajib (tanpa Genkit/Firebase untuk order)
4. Tracking: GTM only (jangan dual-load gtag Ads)
5. Canonical/sitemap pakai HTTPS produksi — jangan localhost
6. Jangan pola CTA baru / countdown palsu

## Yang BOLEH beda
- Brand config (nama, kota, domain, WA, GTM, logo, OG, promo, alamat)
- Token warna (utamakan dulu visual RMB demi paritas Ads; recolor belakangan)
- Data armada / harga / FAQ / galeri
- Halaman SEO lokasi **kota ini saja**

## Arsitektur target
src/brands/types.ts
src/brands/{{BRAND_ID}}.ts
src/brands/index.ts  → getBrand / getSiteUrl / getWhatsAppNumber / getGtmId
public/brands/{{BRAND_ID}}/

Vercel: 1 project per brand
NEXT_PUBLIC_BRAND={{BRAND_ID}}
NEXT_PUBLIC_SITE_URL={{domain}}
NEXT_PUBLIC_WHATSAPP_NUMBER={{wa}}
NEXT_PUBLIC_GTM_ID={{gtm}}

## Cara kerja (urut)
1. Audit gap vs RMB (struktur, hardcode kota lain, tracking, asset berat)
2. Brand config + logo WebP
3. Ganti hardcode kota → kota brand ini (termasuk form & maps embed)
4. SEO lokasi: buat page dulu, baru isi seoLocations (kosongkan dulu agar tidak 404)
5. npm run build + smoke (#pesan→WA, logo, GTM, canonical)
6. Laporkan singkat: selesai / blocked / next

## Larangan
- Jangan redesign layout
- Jangan commit/push/.env secrets kecuali diminta
- Jangan ubah DNS / hapus Firebase kecuali diminta eksplisit
- Jangan tautkan SEO lokasi kota brand lain

Mulai dengan: identifikasi brand folder ini, ringkas gap vs RMB (max 10 baris),
lalu kerjakan langkah tertinggi yang belum selesai. Tanyakan hanya data kritis
yang hilang (alamat/WA/domain) — sekali saja.
```

---

## Contoh isi cepat

### RMJP
```text
BRAND_ID: rmjp
Nama: PT Rental Motor Jakarta Perkasa
Kota: Jakarta
Domain: https://rentalmotorjktrmjp.com
WA: 6285189976267
GTM: GTM-KQMLGLZM
Ads: AW-16854981726
IG: https://www.instagram.com/rentalmotorjakartapusatrmjp/
TikTok: https://www.tiktok.com/@rentalmotorjakart2
Alamat: Menteng, Jakarta Pusat (konfirmasi jalan resmi) · -6.168133, 106.841649
```

### RMB (maintenance template)
```text
BRAND_ID: rmb
Nama: RMB Rental Motor Bandung
Kota: Bandung
Domain: https://rentalmotorbandungrmb.com
WA: 6282329616166
GTM: GTM-KM5GLHDW
Ads: AW-11380968042
```

### RMC / Nethen
Isi field yang sama dari site lama masing-masing sebelum menjalankan agent.
