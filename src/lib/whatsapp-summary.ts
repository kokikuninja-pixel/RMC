/**
 * Template pesan WhatsApp untuk permintaan sewa.
 * Menggantikan Genkit AI — isi pesan sama dengan template sebelumnya, tanpa backend.
 */

export type WhatsAppOrderSummaryInput = {
  previousCustomer: string;
  name: string;
  phone: string;
  email?: string;
  ktp?: string;
  currentDomicile?: string;
  workLocation?: string;
  previousInvoice?: string;
  socialMediaPlatform?: string;
  socialMediaUsername?: string;
  desiredMotor: string;
  rentalStartDate: string;
  rentalStartTime: string;
  rentalEndDate: string;
  rentalEndTime: string;
  unitCount: number;
  personCount: number;
  pickupMethod: string;
  deliveryAddress?: string;
  usagePurpose: string;
  destination: string;
  sourceOfInformation: string;
};

export function buildWhatsAppOrderSummary(input: WhatsAppOrderSummaryInput): string {
  const customerStatusLabel =
    input.previousCustomer === 'yes' ? 'Pelanggan Setia (RO)' : 'Pelanggan Baru';
  const pickupMethodLabel =
    input.pickupMethod === 'branch' ? 'Ambil di Garasi' : 'Antar ke Alamat';

  const lines: string[] = [
    'Halo Admin RMC! 👋',
    'Saya ingin mengajukan permintaan sewa motor melalui website:',
    '',
    `*Status:* ${customerStatusLabel}`,
    `*Nama:* ${input.name}`,
    `*WhatsApp:* ${input.phone}`,
  ];

  if (input.previousInvoice) lines.push(`*Invoice Lama:* ${input.previousInvoice}`);
  if (input.email) lines.push(`*Email:* ${input.email}`);
  if (input.ktp) lines.push(`*KTP:* ${input.ktp}`);
  if (input.currentDomicile) lines.push(`*Domisili:* ${input.currentDomicile}`);
  if (input.workLocation) lines.push(`*Pekerjaan:* ${input.workLocation}`);
  if (input.socialMediaUsername) {
    lines.push(
      `*Sosmed:* ${input.socialMediaPlatform || ''} (@${input.socialMediaUsername})`.trim()
    );
  }

  lines.push(
    '',
    `*Unit Motor:* ${input.desiredMotor}`,
    `*Jumlah:* ${input.unitCount} Unit (${input.personCount} Orang)`,
    `*Tgl. Mulai:* ${input.rentalStartDate} (Jam ${input.rentalStartTime})`,
    `*Tgl. Selesai:* ${input.rentalEndDate} (Jam ${input.rentalEndTime})`,
    '',
    `*Metode:* ${pickupMethodLabel}`
  );

  if (input.deliveryAddress) lines.push(`*Alamat:* ${input.deliveryAddress}`);

  lines.push(
    '',
    `*Kebutuhan:* ${input.usagePurpose}`,
    `*Tujuan:* ${input.destination}`,
    '',
    `*Info dari:* ${input.sourceOfInformation}`,
    '',
    'Mohon info ketersediaan unitnya, min! Terima kasih.'
  );

  return lines.join('\n');
}
