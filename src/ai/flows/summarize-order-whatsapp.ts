'use server';

/**
 * @fileOverview A flow for summarizing order details for WhatsApp using AI.
 *
 * - summarizeOrderForWhatsApp - A function that summarizes order details for WhatsApp.
 * - SummarizeOrderForWhatsAppInput - The input type for the summarizeOrderForWhatsApp function.
 * - SummarizeOrderForWhatsAppOutput - The return type for the summarizeOrderForWhatsApp function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeOrderForWhatsAppInputSchema = z.object({
  previousCustomer: z.string().describe('Whether the customer is returning or new.'),
  name: z.string().describe('The name of the customer.'),
  phone: z.string().describe('The phone number of the customer.'),
  email: z.string().optional().describe('The email of the customer.'),
  ktp: z.string().optional().describe('The KTP number of the customer.'),
  currentDomicile: z.string().optional().describe('The current domicile of the customer.'),
  workLocation: z.string().optional().describe('The work location of the customer.'),
  previousInvoice: z.string().optional().describe('Previous invoice number for returning customers.'),
  socialMediaPlatform: z.string().optional().describe('Social media platform name.'),
  socialMediaUsername: z.string().optional().describe('Social media username.'),
  desiredMotor: z.string().describe('The desired motorcycle.'),
  rentalStartDate: z.string().describe('The rental start date.'),
  rentalStartTime: z.string().describe('The rental start time.'),
  rentalEndDate: z.string().describe('The rental end date.'),
  rentalEndTime: z.string().describe('The rental end time.'),
  unitCount: z.number().describe('The number of motorcycle units being rented.'),
  personCount: z.number().describe('The number of people the rental is for.'),
  pickupMethod: z.string().describe('How the unit will be picked up (branch or delivery).'),
  deliveryAddress: z.string().optional().describe('The delivery address if applicable.'),
  usagePurpose: z.string().describe('The purpose for using the motorcycle.'),
  destination: z.string().describe('The intended travel destination(s).'),
  sourceOfInformation: z.string().describe('Where the customer heard about RMC.'),
});
export type SummarizeOrderForWhatsAppInput = z.infer<typeof SummarizeOrderForWhatsAppInputSchema>;

const SummarizeOrderForWhatsAppOutputSchema = z.object({
  summary: z.string().describe('A summarized version of the order details for WhatsApp.'),
});
export type SummarizeOrderForWhatsAppOutput = z.infer<typeof SummarizeOrderForWhatsAppOutputSchema>;

// Internal schema for the prompt input to include pre-formatted labels
const PromptInputSchema = SummarizeOrderForWhatsAppInputSchema.extend({
  customerStatusLabel: z.string(),
  pickupMethodLabel: z.string(),
});

export async function summarizeOrderForWhatsApp(
  input: SummarizeOrderForWhatsAppInput
): Promise<SummarizeOrderForWhatsAppOutput> {
  return summarizeOrderForWhatsAppFlow(input);
}

const summarizeOrderPrompt = ai.definePrompt({
  name: 'summarizeOrderPrompt',
  input: {schema: PromptInputSchema},
  output: {schema: SummarizeOrderForWhatsAppOutputSchema},
  prompt: `Halo Admin RMC! 👋
Saya ingin mengajukan permintaan sewa motor melalui website:

*Status:* {{{customerStatusLabel}}}
*Nama:* {{{name}}}
*WhatsApp:* {{{phone}}}
{{#if previousInvoice}}*Invoice Lama:* {{{previousInvoice}}}{{/if}}
{{#if email}}*Email:* {{{email}}}{{/if}}
{{#if ktp}}*KTP:* {{{ktp}}}{{/if}}
{{#if currentDomicile}}*Domisili:* {{{currentDomicile}}}{{/if}}
{{#if workLocation}}*Pekerjaan:* {{{workLocation}}}{{/if}}
{{#if socialMediaUsername}}*Sosmed:* {{{socialMediaPlatform}}} (@{{{socialMediaUsername}}}){{/if}}

*Unit Motor:* {{{desiredMotor}}}
*Jumlah:* {{{unitCount}}} Unit ({{{personCount}}} Orang)
*Tgl. Mulai:* {{{rentalStartDate}}} (Jam {{{rentalStartTime}}})
*Tgl. Selesai:* {{{rentalEndDate}}} (Jam {{{rentalEndTime}}})

*Metode:* {{{pickupMethodLabel}}}
{{#if deliveryAddress}}*Alamat:* {{{deliveryAddress}}}{{/if}}

*Kebutuhan:* {{{usagePurpose}}}
*Tujuan:* {{{destination}}}

*Info dari:* {{{sourceOfInformation}}}

Mohon info ketersediaan unitnya, min! Terima kasih.`,
});

const summarizeOrderForWhatsAppFlow = ai.defineFlow(
  {
    name: 'summarizeOrderForWhatsAppFlow',
    inputSchema: SummarizeOrderForWhatsAppInputSchema,
    outputSchema: SummarizeOrderForWhatsAppOutputSchema,
  },
  async input => {
    // Process labels in TypeScript instead of Handlebars 'eq' helper
    const customerStatusLabel = input.previousCustomer === 'yes' ? 'Pelanggan Setia (RO)' : 'Pelanggan Baru';
    const pickupMethodLabel = input.pickupMethod === 'branch' ? 'Ambil di Garasi' : 'Antar ke Alamat';

    const {output} = await summarizeOrderPrompt({
      ...input,
      customerStatusLabel,
      pickupMethodLabel,
    });
    return output!;
  }
);