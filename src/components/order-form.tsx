'use client';

import { useState, useEffect } from 'react';
import { useForm, FieldErrors } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { format } from 'date-fns';
import { Calendar as CalendarIcon, Loader2, Send, CheckCircle, RotateCcw, ArrowRight, ArrowLeft, Instagram, Facebook, Tv, User, Bike, CircleCheck, Info } from 'lucide-react';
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
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent } from './ui/card';
import { Progress } from './ui/progress';
import { Tiktok } from './icons/tiktok';

type SubmissionResult = {
  success: boolean;
  id: string;
} | null;

type FieldName = keyof RentalFormValues;

const steps = [
  { id: '01', name: 'Status Penyewa', fields: ['previousCustomer'] as FieldName[] },
  { id: '02', name: 'Informasi Lengkap', fields: [
    'name', 'phone', 'email', 'ktp', 'sim', 'currentDomicile', 'workLocation', 
    'socialMediaPlatform', 'socialMediaUsername', 'previousInvoice', 'desiredMotor', 
    'rentalStartDate', 'rentalStartTime', 'rentalEndDate', 'rentalEndTime', 'unitCount', 
    'personCount', 'pickupMethod', 'deliveryAddress', 'usagePurpose', 'destination', 
    'sourceOfInformation'
  ] as FieldName[] },
  { id: '03', name: 'Review & Kirim' },
];

export function OrderForm() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<SubmissionResult>(null);
  const { toast } = useToast();
  const searchParams = useSearchParams();

  const form = useForm<RentalFormValues>({
    resolver: zodResolver(rentalFormSchema),
    defaultValues: {
      disclaimerAgreed: false,
      previousCustomer: undefined,
      name: '',
      email: '',
      phone: '',
      ktp: '',
      sim: '',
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

  const previousCustomer = form.watch('previousCustomer');
  const pickupMethod = form.watch('pickupMethod');
  const rentalStartDate = form.watch('rentalStartDate');

  const timeOptions = Array.from({ length: (21 - 5) + 1 }, (_, i) => {
    const hour = 5 + i;
    return `${String(hour).padStart(2, '0')}:00`;
  });

  const sourceOptions = ['Google', 'Instagram', 'TikTok', 'Facebook', 'Rekomendasi Teman', 'Lainnya'];
  
  const next = async () => {
    const fields = steps[currentStep].fields;
    const output = await form.trigger(fields as FieldName[], { shouldFocus: true });

    if (!output) return;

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
    if (data.honeypot) {
      console.log('Bot submission detected and blocked.');
      return;
    }
    setIsLoading(true);
    setSubmissionResult(null);

    try {
      const response = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Gagal mengirim permintaan sewa.');
      }
      
      setSubmissionResult({ success: true, id: result.id });
      form.reset();
      setCurrentStep(0);

    } catch (error) {
      console.error('Error submitting booking request:', error);
      toast({
        variant: 'destructive',
        title: 'Gagal Mengirim Permintaan',
        description: error instanceof Error ? error.message : 'Terjadi kesalahan pada server. Silakan coba lagi.',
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

  const inputStyles = "bg-input text-foreground placeholder:text-muted-foreground";
  const labelStyles = "md:text-right text-secondary-foreground/80";
  const itemGridStyles = "grid grid-cols-1 md:grid-cols-4 items-center gap-x-4 space-y-2 md:space-y-0";
  const messageStyles = "md:col-start-2 md:col-span-3";

  if (submissionResult?.success) {
    return (
      <Card className="bg-primary/10 border-primary/20 text-center p-8 flex flex-col items-center">
        <CheckCircle className="h-16 w-16 text-primary mb-4" />
        <h3 className="text-2xl font-bold text-foreground">Permintaan Terkirim!</h3>
        <p className="text-muted-foreground mt-2">Nomor Referensi Anda:</p>
        <p className="font-mono text-lg text-primary font-bold my-2 bg-primary/20 px-3 py-1 rounded-md">{submissionResult.id}</p>
        <p className="text-muted-foreground mt-2 max-w-sm">
          Tim kami akan segera melakukan verifikasi dan menghubungi Anda via WhatsApp untuk konfirmasi ketersediaan unit dan harga final.
        </p>
        <Button onClick={resetForm} variant="outline" className="mt-8">
            <RotateCcw className="mr-2 h-4 w-4" />
            Buat Permintaan Baru
        </Button>
      </Card>
    )
  }

  const Step1Content = () => (
    <FormField
      control={form.control}
      name="previousCustomer"
      render={({ field }) => (
        <FormItem>
          <FormLabel className="text-lg font-semibold text-center block mb-6">Apakah Anda pernah menyewa di RMC sebelumnya?</FormLabel>
          <FormControl>
            <RadioGroup
              onValueChange={(value) => {
                field.onChange(value);
                // Automatically move to next step after selection
                setTimeout(() => next(), 100);
              }}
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
                    "flex flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground cursor-pointer transition-all",
                    field.value === option.value && "border-primary"
                  )}>
                    <User className="h-8 w-8 mb-2" />
                    <span className="font-semibold">{option.label}</span>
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
  );

  const Step2Content = () => (
     <fieldset disabled={isLoading} className="space-y-6">
          <AnimatePresence>
            {previousCustomer && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6 overflow-hidden"
              >
                <h3 className="font-semibold text-lg border-b pb-2 mb-6">Data Diri</h3>
                <FormField control={form.control} name="name" render={({ field }) => ( <FormItem className={itemGridStyles}><FormLabel className={labelStyles}>Nama Lengkap</FormLabel><FormControl className="md:col-span-3"><Input placeholder="Sesuai KTP" {...field} className={inputStyles} /></FormControl><FormMessage className={messageStyles} /></FormItem> )} />
                <FormField control={form.control} name="phone" render={({ field }) => ( <FormItem className={itemGridStyles}><FormLabel className={labelStyles}>No. WhatsApp</FormLabel><FormControl className="md:col-span-3"><Input type="tel" placeholder="081234567890" {...field} className={inputStyles} /></FormControl><FormMessage className={messageStyles} /></FormItem> )}/>

                {previousCustomer === 'yes' && (
                  <FormField control={form.control} name="previousInvoice" render={({ field }) => ( <FormItem className={itemGridStyles}><FormLabel className={labelStyles}>No. Invoice Lama</FormLabel><FormControl className="md:col-span-3"><Input placeholder="Opsional, untuk proses lebih cepat" {...field} className={inputStyles} /></FormControl><FormMessage className={messageStyles} /></FormItem> )} />
                )}

                {previousCustomer === 'no' && (
                  <div className="space-y-6">
                    <FormField control={form.control} name="email" render={({ field }) => ( <FormItem className={itemGridStyles}><FormLabel className={labelStyles}>Email</FormLabel><FormControl className="md:col-span-3"><Input type="email" placeholder="email@anda.com" {...field} className={inputStyles} /></FormControl><FormMessage className={messageStyles} /></FormItem> )} />
                    <FormField control={form.control} name="ktp" render={({ field }) => ( <FormItem className={itemGridStyles}><FormLabel className={labelStyles}>No. KTP</FormLabel><FormControl className="md:col-span-3"><Input placeholder="16 digit nomor KTP" {...field} className={inputStyles} /></FormControl><FormMessage className={messageStyles} /></FormItem> )} />
                    <FormField control={form.control} name="sim" render={({ field }) => ( <FormItem className={itemGridStyles}><FormLabel className={labelStyles}>No. SIM C</FormLabel><FormControl className="md:col-span-3"><Input placeholder="Nomor SIM C aktif" {...field} className={inputStyles} /></FormControl><FormMessage className={messageStyles} /></FormItem> )} />
                    <FormField control={form.control} name="currentDomicile" render={({ field }) => ( <FormItem className={itemGridStyles}><FormLabel className={labelStyles}>Domisili Sekarang</FormLabel><FormControl className="md:col-span-3"><Input placeholder="cth: Cengkareng Timur" {...field} className={inputStyles} /></FormControl><FormMessage className={messageStyles} /></FormItem> )} />
                    <FormField control={form.control} name="workLocation" render={({ field }) => ( <FormItem className={itemGridStyles}><FormLabel className={labelStyles}>Pekerjaan / Lokasi</FormLabel><FormControl className="md:col-span-3"><Input placeholder="cth: Karyawan Swasta / Kantor di Daan Mogot" {...field} className={inputStyles} /></FormControl><FormMessage className={messageStyles} /></FormItem> )} />
                    <div className={itemGridStyles}>
                      <FormLabel className={labelStyles}>Media Sosial (Opsional)</FormLabel>
                      <div className="md:col-span-3 grid grid-cols-5 gap-2">
                        <FormField control={form.control} name="socialMediaPlatform" render={({ field }) => ( <FormItem className="col-span-2"><Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger className={inputStyles}><SelectValue placeholder="Platform" /></SelectTrigger></FormControl><SelectContent><SelectItem value="instagram"><div className="flex items-center gap-2"><Instagram className="h-4 w-4" /> Instagram</div></SelectItem><SelectItem value="tiktok"><div className="flex items-center gap-2"><Tiktok className="h-4 w-4" /> TikTok</div></SelectItem><SelectItem value="facebook"><div className="flex items-center gap-2"><Facebook className="h-4 w-4" /> Facebook</div></SelectItem></SelectContent></Select><FormMessage /></FormItem> )} />
                        <FormField control={form.control} name="socialMediaUsername" render={({ field }) => ( <FormItem className="col-span-3"><FormControl><Input placeholder="Username" {...field} className={inputStyles} /></FormControl><FormMessage /></FormItem> )} />
                      </div>
                    </div>
                  </div>
                )}
                
                <h3 className="font-semibold text-lg border-b pb-2 mb-6 pt-6">Detail Permintaan Sewa</h3>
                <FormField control={form.control} name="desiredMotor" render={({ field }) => ( <FormItem className={itemGridStyles}><FormLabel className={labelStyles}>Jenis Motor</FormLabel><Select onValueChange={field.onChange} value={field.value}><FormControl className="md:col-span-3"><SelectTrigger className={cn(inputStyles, !field.value && "text-muted-foreground")}><SelectValue placeholder="Pilih jenis motor..." /></SelectTrigger></FormControl><SelectContent>{motorInventory.map((motor) => (<SelectItem key={motor.id} value={motor.name}>{motor.name}</SelectItem>))}</SelectContent></Select><FormMessage className={messageStyles} /></FormItem>)}/>
                <FormField control={form.control} name="rentalStartDate" render={({ field }) => ( <FormItem className={itemGridStyles}><FormLabel className={labelStyles}>Tgl. Mulai Sewa</FormLabel><Popover><PopoverTrigger asChild className="md:col-span-3"><FormControl><Button variant={'outline'} className={cn('w-full justify-start text-left font-normal',!field.value && 'text-muted-foreground',inputStyles)}><CalendarIcon className="mr-2 h-4 w-4" />{field.value ? (format(field.value, 'dd LLL, yyyy', { locale: id })) : (<span>Pilih tanggal mulai</span>)}</Button></FormControl></PopoverTrigger><PopoverContent className="w-auto p-0" align="start"><Calendar mode="single" selected={field.value} onSelect={field.onChange} disabled={{ before: new Date() }} initialFocus /></PopoverContent></Popover><FormMessage className={messageStyles} /></FormItem>)}/>
                <FormField control={form.control} name="rentalStartTime" render={({ field }) => ( <FormItem className={itemGridStyles}><FormLabel className={labelStyles}>Jam Mulai</FormLabel><Select onValueChange={field.onChange} value={field.value}><FormControl className="md:col-span-3"><SelectTrigger className={cn(inputStyles, !field.value && "text-muted-foreground")}><SelectValue placeholder="Pilih jam mulai" /></SelectTrigger></FormControl><SelectContent>{timeOptions.map((time) => (<SelectItem key={time} value={time}>{time}</SelectItem>))}</SelectContent></Select><FormMessage className={messageStyles} /></FormItem>)}/>
                <FormField control={form.control} name="rentalEndDate" render={({ field }) => ( <FormItem className={itemGridStyles}><FormLabel className={labelStyles}>Tgl. Selesai Sewa</FormLabel><Popover><PopoverTrigger asChild className="md:col-span-3"><FormControl><Button variant={'outline'} className={cn('w-full justify-start text-left font-normal',!field.value && 'text-muted-foreground',inputStyles)}><CalendarIcon className="mr-2 h-4 w-4" />{field.value ? (format(field.value, 'dd LLL, yyyy', { locale: id })) : (<span>Pilih tanggal selesai</span>)}</Button></FormControl></PopoverTrigger><PopoverContent className="w-auto p-0" align="start"><Calendar mode="single" selected={field.value} onSelect={field.onChange} disabled={{ before: rentalStartDate || new Date() }} initialFocus /></PopoverContent></Popover><FormMessage className={messageStyles} /></FormItem>)}/>
                <FormField control={form.control} name="rentalEndTime" render={({ field }) => ( <FormItem className={itemGridStyles}><FormLabel className={labelStyles}>Jam Selesai</FormLabel><Select onValueChange={field.onChange} value={field.value}><FormControl className="md:col-span-3"><SelectTrigger className={cn(inputStyles, !field.value && "text-muted-foreground")}><SelectValue placeholder="Pilih jam selesai" /></SelectTrigger></FormControl><SelectContent>{timeOptions.map((time) => (<SelectItem key={time} value={time}>{time}</SelectItem>))}</SelectContent></Select><FormMessage className={messageStyles} /></FormItem>)}/>
                <FormField control={form.control} name="unitCount" render={({ field }) => ( <FormItem className={itemGridStyles}><FormLabel className={labelStyles}>Jumlah Unit</FormLabel><FormControl className="md:col-span-3"><Input type="number" min="1" {...field} onChange={e => field.onChange(e.target.valueAsNumber)} className={inputStyles} /></FormControl><FormMessage className={messageStyles} /></FormItem>)}/>
                <FormField control={form.control} name="personCount" render={({ field }) => ( <FormItem className={itemGridStyles}><FormLabel className={labelStyles}>Jumlah Orang</FormLabel><FormControl className="md:col-span-3"><Input type="number" min="1" {...field} onChange={e => field.onChange(e.target.valueAsNumber)} className={inputStyles} /></FormControl><FormMessage className={messageStyles} /></FormItem>)}/>
                <FormField control={form.control} name="pickupMethod" render={({ field }) => ( <FormItem className={itemGridStyles}><FormLabel className={labelStyles}>Metode Pengambilan</FormLabel><FormControl className="md:col-span-3"><RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex flex-col space-y-1"><FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="branch" /></FormControl><FormLabel className="font-normal">Ambil di Cabang</FormLabel></FormItem><FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="delivery" /></FormControl><FormLabel className="font-normal">Antar ke Alamat</FormLabel></FormItem></RadioGroup></FormControl><FormMessage className={messageStyles} /></FormItem>)}/>
                
                <AnimatePresence>
                {pickupMethod === 'delivery' && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                    <FormField control={form.control} name="deliveryAddress" render={({ field }) => ( <FormItem className={itemGridStyles}><FormLabel className={labelStyles}>Alamat Pengantaran</FormLabel><FormControl className="md:col-span-3"><Textarea placeholder="Isi alamat lengkap untuk pengantaran unit" {...field} className={inputStyles} /></FormControl><FormMessage className={messageStyles} /></FormItem>)}/>
                  </motion.div>
                )}
                </AnimatePresence>
                
                <FormField control={form.control} name="usagePurpose" render={({ field }) => ( <FormItem className={itemGridStyles}><FormLabel className={labelStyles}>Kebutuhan</FormLabel><FormControl className="md:col-span-3"><Input placeholder="cth: Wisata, Proyek, Kebutuhan Harian" {...field} className={inputStyles} /></FormControl><FormMessage className={messageStyles} /></FormItem>)}/>
                <FormField control={form.control} name="destination" render={({ field }) => ( <FormItem className={itemGridStyles}><FormLabel className={labelStyles}>Tujuan (Tempat)</FormLabel><FormControl className="md:col-span-3"><Textarea placeholder="cth: PIK, Puri Indah, kantor di Daan Mogot" {...field} className={inputStyles} /></FormControl><FormMessage className={messageStyles} /></FormItem>)}/>
                
                <h3 className="font-semibold text-lg border-b pb-2 mb-6 pt-6">Lainnya</h3>
                <FormField control={form.control} name="sourceOfInformation" render={({ field }) => ( <FormItem className={itemGridStyles}><FormLabel className={labelStyles}>Tahu RMC dari?</FormLabel><Select onValueChange={field.onChange} value={field.value}><FormControl className="md:col-span-3"><SelectTrigger className={cn(inputStyles, !field.value && "text-muted-foreground")}><SelectValue placeholder="Pilih sumber informasi..." /></SelectTrigger></FormControl><SelectContent>{sourceOptions.map((source) => (<SelectItem key={source} value={source}>{source}</SelectItem>))}</SelectContent></Select><FormMessage className={messageStyles} /></FormItem>)}/>
              </motion.div>
            )}
          </AnimatePresence>
     </fieldset>
  );

  const Step3Content = () => {
    const values = form.getValues();
    const reviewItems = [
      { label: 'Status', value: values.previousCustomer === 'yes' ? 'Pelanggan Kembali' : 'Pelanggan Baru' },
      { label: 'Nama', value: values.name },
      { label: 'No. WhatsApp', value: values.phone },
      ...(values.previousCustomer === 'no' ? [
        { label: 'Email', value: values.email },
        { label: 'Domisili', value: values.currentDomicile },
        { label: 'Pekerjaan', value: values.workLocation },
      ] : []),
      { label: 'Motor', value: values.desiredMotor },
      { label: 'Mulai Sewa', value: values.rentalStartDate && `${format(values.rentalStartDate, 'dd MMM yyyy', { locale: id })} - ${values.rentalStartTime}` },
      { label: 'Selesai Sewa', value: values.rentalEndDate && `${format(values.rentalEndDate, 'dd MMM yyyy', { locale: id })} - ${values.rentalEndTime}` },
      { label: 'Pengambilan', value: values.pickupMethod === 'branch' ? 'Ambil di Cabang' : 'Antar ke Alamat' },
      ...(values.pickupMethod === 'delivery' ? [{ label: 'Alamat Antar', value: values.deliveryAddress }] : []),
    ];

    return (
      <div className="space-y-6">
        <h3 className="font-semibold text-lg text-center">Mohon periksa kembali data Anda</h3>
        <Card className="bg-background/50">
          <CardContent className="p-6 space-y-4">
            {reviewItems.map(item => item.value && (
              <div key={item.label} className="flex justify-between items-start text-sm">
                <span className="text-muted-foreground">{item.label}:</span>
                <span className="font-semibold text-right break-words">{item.value}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    );
  };


  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div className="space-y-4">
          <Progress value={((currentStep + 1) / (steps.length + 1)) * 100} className="w-full" />
          <div className="flex justify-between">
            {steps.map((step, index) => (
              <div key={step.id} className="flex flex-col items-center">
                <div className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all",
                  currentStep === index ? "bg-primary border-primary text-primary-foreground" : "bg-muted border-border",
                  currentStep > index && "bg-primary/50 border-primary/50 text-primary-foreground"
                )}>
                  {currentStep > index ? <CheckCircle className="h-5 w-5" /> : step.id}
                </div>
                <p className={cn(
                  "text-xs mt-1 transition-colors",
                  currentStep === index ? "text-primary font-semibold" : "text-muted-foreground",
                   currentStep > index && "text-foreground"
                )}>{step.name}</p>
              </div>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
          >
            {currentStep === 0 && <Step1Content />}
            {currentStep === 1 && <Step2Content />}
            {currentStep === 2 && <Step3Content />}
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 pt-5">
            {currentStep === 0 && (
                <FormField
                control={form.control}
                name="disclaimerAgreed"
                render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4 bg-background/20 mt-8">
                    <FormControl>
                        <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                        />
                    </FormControl>
                    <div className="space-y-1 leading-none">
                        <FormLabel>
                        Saya mengerti bahwa pengisian form ini adalah Permintaan Sewa, bukan konfirmasi booking final. Ketersediaan unit & harga akan dikonfirmasi admin.
                        </FormLabel>
                        <FormMessage />
                    </div>
                    </FormItem>
                )}
                />
            )}
            <div className="flex gap-4 justify-center mt-8">
              {currentStep > 0 && (
                <Button type="button" onClick={prev} variant="outline" disabled={isLoading}>
                  <ArrowLeft className="mr-2 h-4 w-4" /> Kembali
                </Button>
              )}

              {currentStep < steps.length - 1 && currentStep > 0 && (
                 <Button type="button" onClick={next} disabled={isLoading}>
                   Lanjut <ArrowRight className="ml-2 h-4 w-4" />
                 </Button>
              )}

              {currentStep === steps.length - 1 && (
                <Button type="submit" disabled={isLoading} size="lg" className="shadow-lg shadow-primary/30 hover:shadow-primary/50 transition-all duration-300">
                    {isLoading ? (
                    <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Memproses...</>
                    ) : (
                    <><Send className="mr-2 h-4 w-4" /> Ajukan Permintaan Sewa</>
                    )}
                </Button>
              )}
            </div>
        </div>

        <FormField control={form.control} name="honeypot" render={({ field }) => (<FormItem className="hidden"><FormControl><Input {...field} tabIndex={-1} autoComplete="off" /></FormControl></FormItem>)}/>
        
      </form>
    </Form>
  );
}
