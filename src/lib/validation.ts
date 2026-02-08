import { z } from "zod";

export const rentalFormSchema = z.object({
  // Meta
  disclaimerAgreed: z.literal(true, {
    errorMap: () => ({ message: "Anda harus menyetujui pernyataan ini untuk melanjutkan." }),
  }),
  honeypot: z.string().optional(),

  // Step 1: Renter Status
  previousCustomer: z.enum(['yes', 'no'], {
    required_error: "Pilih status penyewa untuk melanjutkan.",
  }),

  // Customer Data (shared and conditional)
  name: z.string().min(2, { message: "Nama lengkap harus diisi (minimal 2 karakter)." }),
  phone: z.string().min(10, { message: "Nomor WhatsApp tidak valid." }).regex(/^(\+62|0)8[1-9][0-9]{7,10}$/, { message: "Gunakan format 08xx atau +628xx." }),
  previousInvoice: z.string().optional(),
  
  // New customer only fields
  email: z.string().email({ message: "Format email tidak valid." }).optional(),
  ktp: z.string().length(16, { message: "Nomor KTP harus 16 digit." }).optional(),
  sim: z.string().min(5, { message: "Nomor SIM C harus diisi." }).optional(),
  currentDomicile: z.string().min(3, { message: "Domisili sekarang harus diisi." }).optional(),
  workLocation: z.string().min(3, { message: "Pekerjaan/lokasi kerja harus diisi." }).optional(),
  
  socialMediaPlatform: z.enum(['instagram', 'tiktok', 'facebook']).optional(),
  socialMediaUsername: z.string().optional(),
  sourceOfInformation: z.string({ required_error: "Sumber informasi harus dipilih." }),


  // Rental Details
  desiredMotor: z.string({ required_error: "Silakan pilih jenis motor." }),
  rentalStartDate: z.date({ required_error: "Tanggal mulai sewa harus diisi." }),
  rentalStartTime: z.string({ required_error: "Jam mulai sewa harus diisi." }),
  rentalEndDate: z.date({ required_error: "Tanggal selesai sewa harus diisi." }),
  rentalEndTime: z.string({ required_error: "Jam selesai sewa harus diisi." }),
  unitCount: z.coerce.number().min(1, "Jumlah unit minimal 1."),
  personCount: z.coerce.number().min(1, "Jumlah orang minimal 1."),
  
  pickupMethod: z.enum(['branch', 'delivery'], {
    required_error: "Pilih metode pengambilan.",
  }),
  deliveryAddress: z.string().optional(),
  
  usagePurpose: z.string().min(3, { message: "Kebutuhan pemakaian harus diisi." }),
  destination: z.string().min(5, { message: "Tujuan (tempat) harus diisi, minimal 5 karakter." }),

}).superRefine((data, ctx) => {
  if (data.previousCustomer === 'no') {
    if (!data.email) ctx.addIssue({ code: 'custom', message: 'Email harus diisi.', path: ['email'] });
    if (!data.ktp) ctx.addIssue({ code: 'custom', message: 'Nomor KTP harus diisi.', path: ['ktp'] });
    if (!data.sim) ctx.addIssue({ code: 'custom', message: 'Nomor SIM C harus diisi.', path: ['sim'] });
    if (!data.currentDomicile) ctx.addIssue({ code: 'custom', message: 'Domisili harus diisi.', path: ['currentDomicile'] });
    if (!data.workLocation) ctx.addIssue({ code: 'custom', message: 'Pekerjaan/lokasi kerja harus diisi.', path: ['workLocation'] });
  }

  if (data.pickupMethod === 'delivery' && (!data.deliveryAddress || data.deliveryAddress.length < 10)) {
    ctx.addIssue({
      code: 'custom',
      message: 'Alamat pengantaran lengkap harus diisi (minimal 10 karakter).',
      path: ['deliveryAddress'],
    });
  }
  
  if (data.rentalStartDate && data.rentalEndDate && data.rentalEndDate < data.rentalStartDate) {
    ctx.addIssue({
      message: 'Tanggal selesai tidak boleh sebelum tanggal mulai.',
      path: ['rentalEndDate'],
    });
  }

  if (data.socialMediaPlatform && (!data.socialMediaUsername || data.socialMediaUsername.trim() === '')) {
    ctx.addIssue({
      code: 'custom',
      message: 'Username media sosial harus diisi jika platform dipilih.',
      path: ['socialMediaUsername'],
    });
  }
});


export type RentalFormValues = z.infer<typeof rentalFormSchema>;
