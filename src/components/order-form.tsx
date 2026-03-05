'use client';

import { useState, useEffect, useMemo } from 'react';
import { useForm, UseFormReturn } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { format, differenceInDays } from 'date-fns';
import { Calendar as CalendarIcon, Loader2, Send, CheckCircle, RotateCcw, ArrowRight, ArrowLeft, Instagram, Facebook, User, Info, Calendar as CalendarIconLucide } from 'lucide-react';
import { id } from 'date-fns/locale';
import { motion, AnimatePresence } from 'framer-motion';
import { useSearchParams } from 'next/navigation';

import { rentalFormSchema, type RentalFormValues } from '@/lib/validation';
import { motorInventory } from '@/lib/data';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent } from './ui/card';
import { Progress } from './ui/progress';
import { Tiktok } from './icons/tiktok';
import { WhatsappIcon } from './icons/whatsapp';
import { summarizeOrderForWhatsApp } from '@/ai/flows/summarize-order-whatsapp';

type SubmissionResult = {
  success: boolean;
  whatsappUrl: string;
} | null;

type FieldName = keyof RentalFormValues;

const steps = [
  { id: '01', name: 'Status Penyewa', fields: ['previousCustomer'] as FieldName[] },
  { id: '02', name: 'Informasi Lengkap', fields: [
    'name', 'phone', 'email', 'ktp', 'currentDomicile', 'workLocation', 
    'socialMediaPlatform', 'socialMediaUsername', 'previousInvoice', 'desiredMotor', 
    'rentalStartDate', 'rentalStartTime', 'rentalEndDate', 'rentalEndTime', 'unitCount', 
    'personCount', 'pickupMethod', 'deliveryAddress', 'usagePurpose', 'destination', 
    'sourceOfInformation'
  ] as FieldName[] },
  { id: '03', name: 'Review & Kirim' },
];

function Step1Content({ form }: { form: UseFormReturn<RentalFormValues> }) {
  return (
    <div className="space-y-6">
        <h3 className="text-xl font-bold text-center">Status Penyewa</h3>
        <FormField
        control={form.control}
        name="previousCustomer"
        render={({ field }) => (
            <FormItem>
            <FormControl>
                <RadioGroup
                onValueChange={field.onChange}
                defaultValue={field.value}
                className="flex flex-col md:flex-row gap-4 justify-center"
                >
                {[
                    { value: 'no', label: 'Belum, ini pertama kali' },
                    { value: 'yes', label: 'Ya, saya pelanggan setia' },
                ].map(option => (
                    <FormItem key={option.value} className="flex-1">
                    <FormControl>
                        <RadioGroupItem value={option.value} className="sr-only" />
                    </FormControl>
                    <FormLabel className={cn(
                        "flex flex-col items-center justify-center rounded-xl border-2 border-muted bg-popover p-8 hover:bg-accent hover:text-accent-foreground cursor-pointer transition-all h-full",
                        field.value === option.value && "border-primary bg-primary/5"
                    )}>
                        <User className={cn("h-12 w-12 mb-4", field.value === option.value ? "text-primary" : "text-muted-foreground")} />
                        <span className="font-bold text-lg text-center leading-tight">{option.label}</span>
                    </FormLabel>
                    </FormItem>
                ))}
                </RadioGroup>
            </FormControl>
            <div className="text-center">
                <FormMessage />
            </div>
            </FormItem>
        )}
        />
    </div>
  );
}

function Step2Content({ form, isLoading, previousCustomer, pickupMethod, rentalStartDate }: { 
  form: UseFormReturn<RentalFormValues>, 
  isLoading: boolean,
  previousCustomer?: string,
  pickupMethod?: string,
  rentalStartDate?: Date
}) {
  const timeOptions = Array.from({ length: (21 - 5) + 1 }, (_, i) => {
    const hour = 5 + i;
    return `${String(hour).padStart(2, '0')}:00`;
  });

  const sourceOptions = ['Google', 'Instagram', 'TikTok', 'Facebook', 'Rekomendasi Teman', 'Lainnya'];

  return (
     <fieldset disabled={isLoading} className="space-y-8">
        {previousCustomer && (
            <div className="space-y-8">
                <div className="bg-muted/30 p-6 rounded-xl border">
                    <h3 className="font-bold text-lg mb-6 flex items-center gap-2 border-b pb-2">
                        <User className="h-5 w-5 text-primary" /> Data Diri
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField control={form.control} name="name" render={({ field }) => ( <FormItem><FormLabel>Nama Lengkap (Sesuai KTP)</FormLabel><FormControl><Input placeholder="Contoh: Budi Santoso" {...field} /></FormControl><FormMessage /></FormItem> )} />
                        <FormField control={form.control} name="phone" render={({ field }) => ( <FormItem><FormLabel>No. WhatsApp</FormLabel><FormControl><Input type="tel" placeholder="Contoh: 0852xxxx" {...field} /></FormControl><FormMessage /></FormItem> )}/>
                        
                        {previousCustomer === 'yes' && (
                        <FormField control={form.control} name="previousInvoice" render={({ field }) => ( <FormItem className="md:col-span-2"><FormLabel>No. Invoice Lama (Opsional)</FormLabel><FormControl><Input placeholder="Untuk mempercepat proses verifikasi" {...field} /></FormControl><FormMessage /></FormItem> )} />
                        )}

                        {previousCustomer === 'no' && (
                        <>
                            <FormField control={form.control} name="email" render={({ field }) => ( <FormItem><FormLabel>Email</FormLabel><FormControl><Input type="email" placeholder="email@anda.com" {...field} /></FormControl><FormMessage /></FormItem> )} />
                            <FormField control={form.control} name="ktp" render={({ field }) => ( <FormItem><FormLabel>No. KTP</FormLabel><FormControl><Input placeholder="16 digit nomor KTP" {...field} /></FormControl><FormMessage /></FormItem> )} />
                            <FormField control={form.control} name="currentDomicile" render={({ field }) => ( <FormItem><FormLabel>Domisili Sekarang</FormLabel><FormControl><Input placeholder="Contoh: Tangerang / Jakarta Barat" {...field} /></FormControl><FormMessage /></FormItem> )} />
                            <FormField control={form.control} name="workLocation" render={({ field }) => ( <FormItem><FormLabel>Pekerjaan / Lokasi Kerja</FormLabel><FormControl><Input placeholder="Contoh: Karyawan / Cengkareng" {...field} /></FormControl><FormMessage /></FormItem> )} />
                            
                            <FormItem className="md:col-span-2">
                                <FormLabel>Media Sosial (Opsional)</FormLabel>
                                <div className="grid grid-cols-5 gap-2">
                                    <FormField control={form.control} name="socialMediaPlatform" render={({ field }) => ( <div className="col-span-2"><Select onValueChange={field.onChange} value={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Platform" /></SelectTrigger></FormControl><SelectContent><SelectItem value="instagram"><div className="flex items-center gap-2"><Instagram className="h-4 w-4" /> Instagram</div></SelectItem><SelectItem value="tiktok"><div className="flex items-center gap-2"><Tiktok className="h-4 w-4" /> TikTok</div></SelectItem><SelectItem value="facebook"><div className="flex items-center gap-2"><Facebook className="h-4 w-4" /> Facebook</div></SelectItem></SelectContent></Select></div> )} />
                                    <FormField control={form.control} name="socialMediaUsername" render={({ field }) => ( <div className="col-span-3"><FormControl><Input placeholder="Username" {...field} /></FormControl></div> )} />
                                </div>
                                <FormMessage />
                            </FormItem>
                        </>
                        )}
                    </div>
                </div>
                
                <div className="bg-muted/30 p-6 rounded-xl border">
                    <h3 className="font-bold text-lg mb-6 flex items-center gap-2 border-b pb-2">
                        <CalendarIconLucide className="h-5 w-5 text-primary" /> Detail Permintaan Sewa
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField control={form.control} name="desiredMotor" render={({ field }) => ( <FormItem className="md:col-span-2"><FormLabel>Jenis Motor</FormLabel><Select onValueChange={field.onChange} value={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Pilih jenis motor yang ingin disewa..." /></SelectTrigger></FormControl><SelectContent>{motorInventory.map((motor) => (<SelectItem key={motor.id} value={motor.name}>{motor.name}</SelectItem>))}</SelectContent></Select><FormMessage /></FormItem>)}/>
                        
                        <div className="grid grid-cols-2 gap-4 md:col-span-2">
                            <FormField control={form.control} name="rentalStartDate" render={({ field }) => ( <FormItem><FormLabel>Tgl. Mulai</FormLabel><Popover><PopoverTrigger asChild><FormControl><Button variant={'outline'} className={cn('w-full justify-start text-left font-normal', !field.value && 'text-muted-foreground')}><CalendarIcon className="mr-2 h-4 w-4" />{field.value ? format(field.value, 'dd MMM yyyy', { locale: id }) : 'Pilih tanggal'}</Button></FormControl></PopoverTrigger><PopoverContent className="w-auto p-0" align="start"><Calendar mode="single" selected={field.value} onSelect={field.onChange} disabled={{ before: new Date() }} initialFocus /></PopoverContent></Popover><FormMessage /></FormItem>)}/>
                            <FormField control={form.control} name="rentalStartTime" render={({ field }) => ( <FormItem><FormLabel>Jam Mulai</FormLabel><Select onValueChange={field.onChange} value={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Jam" /></SelectTrigger></FormControl><SelectContent>{timeOptions.map((time) => (<SelectItem key={time} value={time}>{time}</SelectItem>))}</SelectContent></Select><FormMessage /></FormItem>)}/>
                        </div>

                        <div className="grid grid-cols-2 gap-4 md:col-span-2">
                            <FormField control={form.control} name="rentalEndDate" render={({ field }) => ( <FormItem><FormLabel>Tgl. Selesai</FormLabel><Popover><PopoverTrigger asChild><FormControl><Button variant={'outline'} className={cn('w-full justify-start text-left font-normal', !field.value && 'text-muted-foreground')}><CalendarIcon className="mr-2 h-4 w-4" />{field.value ? format(field.value, 'dd MMM yyyy', { locale: id }) : 'Pilih tanggal'}</Button></FormControl></PopoverTrigger><PopoverContent className="w-auto p-0" align="start"><Calendar mode="single" selected={field.value} onSelect={field.onChange} disabled={{ before: rentalStartDate || new Date() }} initialFocus /></PopoverContent></Popover><FormMessage /></FormItem>)}/>
                            <FormField control={form.control} name="rentalEndTime" render={({ field }) => ( <FormItem><FormLabel>Jam Selesai</FormLabel><Select onValueChange={field.onChange} value={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Jam" /></SelectTrigger></FormControl><SelectContent>{timeOptions.map((time) => (<SelectItem key={time} value={time}>{time}</SelectItem>))}</SelectContent></Select><FormMessage /></FormItem>)}/>
                        </div>

                        <FormField control={form.control} name="unitCount" render={({ field }) => ( <FormItem><FormLabel>Jumlah Unit</FormLabel><FormControl><Input type="number" min="1" {...field} onChange={e => field.onChange(e.target.valueAsNumber)} /></FormControl><FormMessage /></FormItem>)}/>
                        <FormField control={form.control} name="personCount" render={({ field }) => ( <FormItem><FormLabel>Jumlah Orang</FormLabel><FormControl><Input type="number" min="1" {...field} onChange={e => field.onChange(e.target.valueAsNumber)} /></FormControl><FormMessage /></FormItem>)}/>
                        
                        <FormField control={form.control} name="pickupMethod" render={({ field }) => ( <FormItem className="md:col-span-2"><FormLabel>Metode Pengambilan</FormLabel><FormControl><RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex flex-row gap-6"><FormItem className="flex items-center space-x-2 space-y-0"><FormControl><RadioGroupItem value="branch" /></FormControl><FormLabel className="font-normal">Ambil di Garasi</FormLabel></FormItem><FormItem className="flex items-center space-x-2 space-y-0"><FormControl><RadioGroupItem value="delivery" /></FormControl><FormLabel className="font-normal">Antar ke Alamat</FormLabel></FormItem></RadioGroup></FormControl><FormMessage /></FormItem>)}/>
                        
                        {pickupMethod === 'delivery' && (
                        <FormField control={form.control} name="deliveryAddress" render={({ field }) => ( <FormItem className="md:col-span-2"><FormLabel>Alamat Pengantaran</FormLabel><FormControl><Textarea placeholder="Alamat lengkap pengantaran unit..." {...field} /></FormControl><FormMessage /></FormItem>)}/>
                        )}
                        
                        <FormField control={form.control} name="usagePurpose" render={({ field }) => ( <FormItem><FormLabel>Kebutuhan</FormLabel><FormControl><Input placeholder="Contoh: Wisata / Kerja" {...field} /></FormControl><FormMessage /></FormItem>)}/>
                        <FormField control={form.control} name="destination" render={({ field }) => ( <FormItem><FormLabel>Tujuan Lokasi</FormLabel><FormControl><Input placeholder="Contoh: PIK / Jakarta Barat" {...field} /></FormControl><FormMessage /></FormItem>)}/>
                    </div>
                </div>
                
                <div className="bg-muted/30 p-6 rounded-xl border">
                    <FormField control={form.control} name="sourceOfInformation" render={({ field }) => ( <FormItem><FormLabel>Mengetahui RMC dari mana?</FormLabel><Select onValueChange={field.onChange} value={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Pilih sumber..." /></SelectTrigger></FormControl><SelectContent>{sourceOptions.map((source) => (<SelectItem key={source} value={source}>{source}</SelectItem>))}</SelectContent></Select><FormMessage /></FormItem>)}/>
                </div>
            </div>
        )}
     </fieldset>
  );
}

function Step3Content({ values, estimatedPrice }: { values: RentalFormValues, estimatedPrice: number }) {
  const reviewItems = [
    { label: 'Status', value: values.previousCustomer === 'yes' ? 'Pelanggan Kembali' : 'Pelanggan Baru' },
    { label: 'Nama', value: values.name },
    { label: 'No. WhatsApp', value: values.phone },
    { label: 'Motor', value: values.desiredMotor },
    { label: 'Durasi', value: values.rentalStartDate && values.rentalEndDate ? `${differenceInDays(new Date(values.rentalEndDate), new Date(values.rentalStartDate)) + 1} Hari` : '' },
    { label: 'Pengambilan', value: values.pickupMethod === 'branch' ? 'Ambil di Garasi' : 'Antar ke Alamat' },
  ];

  return (
    <div className="space-y-6">
      <h3 className="text-xl font-bold text-center">Tinjau Permintaan Anda</h3>
      <Card className="bg-secondary/10 border-2">
        <CardContent className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-y-4 text-sm">
              {reviewItems.map(item => item.value && (
                  <div key={item.label} className="contents">
                      <span className="text-muted-foreground">{item.label}</span>
                      <span className="font-bold text-right">{item.value}</span>
                  </div>
              ))}
          </div>
          
          <div className="border-t pt-4 mt-4">
              <div className="flex justify-between items-center mb-1">
                  <span className="text-lg font-bold">Estimasi Biaya</span>
                  <span className="text-xl font-black text-primary">Rp {estimatedPrice.toLocaleString('id-ID')}</span>
              </div>
              <p className="text-[10px] text-muted-foreground italic">
                  *Estimasi ini belum termasuk biaya tambahan weekend/tanggal merah dan jasa antar-jemput. Harga final akan dikonfirmasi admin.
              </p>
          </div>
        </CardContent>
      </Card>
      
      <div className="bg-primary/5 p-4 rounded-lg border border-primary/20 flex gap-3">
          <Info className="h-5 w-5 text-primary shrink-0 mt-0.5" />
          <p className="text-xs text-muted-foreground leading-relaxed">
              Harap siapkan fisik KTP dan salah satu identitas asli lainnya (ID Card Kerja/KTM/Tiket PP) sebagai jaminan saat pengambilan unit.
          </p>
      </div>
    </div>
  );
}

export function OrderForm() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<SubmissionResult>(null);
  const { toast } = useToast();
  const searchParams = useSearchParams();

  const form = useForm<RentalFormValues>({
    resolver: zodResolver(rentalFormSchema),
    mode: 'onTouched',
    defaultValues: {
      disclaimerAgreed: false,
      previousCustomer: undefined,
      name: '',
      email: '',
      phone: '',
      ktp: '',
      currentDomicile: '',
      workLocation: '',
      socialMediaPlatform: undefined,
      socialMediaUsername: '',
      sourceOfInformation: undefined,
      previousInvoice: '',
      desiredMotor: undefined,
      rentalStartDate: undefined,
      rentalStartTime: undefined,
      rentalEndDate: undefined,
      rentalEndTime: undefined,
      pickupMethod: undefined,
      deliveryAddress: '',
      unitCount: 1,
      personCount: 1,
      usagePurpose: '',
      destination: '',
      honeypot: '',
    },
  });

  useEffect(() => {
    const motorFromQuery = searchParams.get('motor');
    if (motorFromQuery && !form.getValues('desiredMotor')) {
        const decodedMotor = decodeURIComponent(motorFromQuery);
        const isValidMotor = motorInventory.some(motor => motor.name === decodedMotor);
        if (isValidMotor) {
            form.setValue('desiredMotor', decodedMotor, { shouldValidate: true });
        }
    }
  }, [searchParams, form]);

  const formData = form.watch();
  const { previousCustomer, pickupMethod, rentalStartDate, rentalEndDate, desiredMotor, unitCount } = formData;

  const estimatedPrice = useMemo(() => {
    if (!desiredMotor || !rentalStartDate || !rentalEndDate) return 0;
    const motor = motorInventory.find(m => m.name === desiredMotor);
    if (!motor) return 0;
    
    const days = Math.max(1, differenceInDays(new Date(rentalEndDate), new Date(rentalStartDate)) + 1);
    return motor.price * days * (unitCount || 1);
  }, [desiredMotor, rentalStartDate, rentalEndDate, unitCount]);

  const next = async () => {
    const fields = steps[currentStep].fields;
    if (fields) {
      const output = await form.trigger(fields as FieldName[], { shouldFocus: true });
      if (!output) return;
    }

    if (currentStep < steps.length - 1) {
      setCurrentStep(step => step + 1);
    }
  }

  const prev = () => {
    if (currentStep > 0) {
      setCurrentStep(step => step - 1);
    }
  }

  async function onSubmit(data: RentalFormValues) {
    if (data.honeypot) return;
    setIsLoading(true);

    try {
      // Menggunakan Genkit Flow secara langsung untuk mendapatkan ringkasan WhatsApp
      const { summary } = await summarizeOrderForWhatsApp({
        previousCustomer: data.previousCustomer,
        name: data.name,
        phone: data.phone,
        email: data.email || '',
        ktp: data.ktp || '',
        currentDomicile: data.currentDomicile || '',
        workLocation: data.workLocation || '',
        previousInvoice: data.previousInvoice || '',
        socialMediaPlatform: data.socialMediaPlatform || '',
        socialMediaUsername: data.socialMediaUsername || '',
        desiredMotor: data.desiredMotor,
        rentalStartDate: format(new Date(data.rentalStartDate), 'dd MMM yyyy'),
        rentalStartTime: data.rentalStartTime,
        rentalEndDate: format(new Date(data.rentalEndDate), 'dd MMM yyyy'),
        rentalEndTime: data.rentalEndTime,
        unitCount: data.unitCount,
        personCount: data.personCount,
        pickupMethod: data.pickupMethod,
        deliveryAddress: data.deliveryAddress || '',
        usagePurpose: data.usagePurpose,
        destination: data.destination,
        sourceOfInformation: data.sourceOfInformation,
      });

      const whatsappUrl = `https://wa.me/6285280745696?text=${encodeURIComponent(summary)}`;
      
      setSubmissionResult({ 
        success: true, 
        whatsappUrl: whatsappUrl
      });

      // Buka WhatsApp di tab baru
      window.open(whatsappUrl, '_blank');

      form.reset();
      setCurrentStep(0);

    } catch (error) {
      console.error('Submission error:', error);
      toast({
        variant: 'destructive',
        title: 'Gagal Menghasilkan Ringkasan',
        description: 'Terjadi kesalahan saat memproses permintaan Anda. Silakan coba lagi.',
      });
    } finally {
      setIsLoading(false);
    }
  }
  
  const resetForm = () => {
    setSubmissionResult(null);
    form.reset();
    setCurrentStep(0);
  }

  if (submissionResult?.success) {
    return (
      <Card className="bg-primary/10 border-primary/20 text-center p-8 flex flex-col items-center">
        <CheckCircle className="h-20 w-20 text-primary mb-6 animate-bounce" />
        <h3 className="text-3xl font-extrabold text-foreground">Hampir Selesai!</h3>
        <p className="text-muted-foreground mt-4 mb-8">
            Ringkasan permintaan Anda telah disiapkan oleh AI. Silakan klik tombol di bawah untuk mengirimkannya ke Admin kami via WhatsApp.
        </p>
        
        <div className="max-w-md w-full space-y-6">
            <Button asChild size="lg" className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white shadow-xl shadow-[#25D366]/20 py-8 text-xl font-bold">
                <a href={submissionResult.whatsappUrl} target="_blank" rel="noopener noreferrer">
                    <WhatsappIcon className="mr-3 h-8 w-8" /> Kirim ke WhatsApp
                </a>
            </Button>

            <div className="flex items-center gap-2 text-xs bg-muted/50 p-3 rounded-md text-left">
                <Info className="h-4 w-4 shrink-0 text-primary" />
                <span>Jika WhatsApp tidak terbuka otomatis, silakan klik tombol hijau di atas. Admin akan segera merespon ketersediaan unit.</span>
            </div>
        </div>
        <Button onClick={resetForm} variant="outline" className="mt-12">
            <RotateCcw className="mr-2 h-4 w-4" />
            Buat Permintaan Baru
        </Button>
      </Card>
    )
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-10">
        <div className="space-y-4">
          <Progress value={((currentStep + 1) / steps.length) * 100} className="h-2" />
          <div className="flex justify-between px-2">
            {steps.map((step, index) => (
              <div key={step.id} className="flex flex-col items-center">
                <div className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 font-bold",
                  currentStep === index ? "bg-primary border-primary text-primary-foreground scale-110 shadow-lg" : "bg-muted border-border text-muted-foreground",
                  currentStep > index && "bg-primary/20 border-primary text-primary"
                )}>
                  {currentStep > index ? <CheckCircle className="h-6 w-6" /> : step.id}
                </div>
                <span className={cn(
                  "text-[10px] mt-2 font-bold uppercase tracking-widest text-center",
                  currentStep >= index ? "text-foreground" : "text-muted-foreground"
                )}>{step.name}</span>
              </div>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="min-h-[300px]"
          >
            {currentStep === 0 && <Step1Content form={form} />}
            {currentStep === 1 && (
              <Step2Content 
                form={form} 
                isLoading={isLoading} 
                previousCustomer={previousCustomer} 
                pickupMethod={pickupMethod}
                rentalStartDate={rentalStartDate}
              />
            )}
            {currentStep === 2 && <Step3Content values={formData} estimatedPrice={estimatedPrice} />}
          </motion.div>
        </AnimatePresence>

        <div className="space-y-6 pt-6 border-t">
             {currentStep === steps.length - 1 && (
                <FormField
                control={form.control}
                name="disclaimerAgreed"
                render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-xl border-2 p-4 bg-primary/5 hover:bg-primary/10 transition-colors">
                    <FormControl>
                        <Checkbox checked={field.value} onCheckedChange={field.onChange} className="h-5 w-5" />
                    </FormControl>
                    <div className="space-y-1">
                        <FormLabel className="text-sm font-medium leading-relaxed cursor-pointer">
                            Saya mengerti bahwa pengisian form ini adalah <strong>Permintaan Sewa</strong>. Ketersediaan unit dan harga final akan dikonfirmasi admin melalui WhatsApp.
                        </FormLabel>
                        <FormMessage />
                    </div>
                    </FormItem>
                )}
                />
            )}
            
            <div className="flex flex-col-reverse sm:flex-row gap-3 justify-center">
              {currentStep > 0 && (
                <Button type="button" onClick={prev} variant="outline" disabled={isLoading} className="w-full sm:w-auto px-10">
                  <ArrowLeft className="mr-2 h-4 w-4" /> Kembali
                </Button>
              )}

              {currentStep < steps.length - 1 && (
                 <Button type="button" onClick={next} disabled={isLoading} className="w-full sm:w-auto px-10">
                   Lanjut <ArrowRight className="ml-2 h-4 w-4" />
                 </Button>
              )}

              {currentStep === steps.length - 1 && (
                <Button 
                    type="submit" 
                    disabled={isLoading || !formData.disclaimerAgreed} 
                    size="lg" 
                    className="w-full sm:w-auto px-12 shadow-xl shadow-primary/20 hover:scale-105 transition-all"
                >
                    {isLoading ? (
                    <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Memproses AI...</>
                    ) : (
                    <><Send className="mr-2 h-5 w-5" /> Lanjut ke WhatsApp</>
                    )}
                </Button>
              )}
            </div>
        </div>

        <FormField control={form.control} name="honeypot" render={({ field }) => (<FormItem className="hidden"><FormControl><Input {...field} tabIndex={-1} /></FormControl></FormItem>)}/>
      </form>
    </Form>
  );
}