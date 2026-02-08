'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { format } from 'date-fns';
import { Calendar as CalendarIcon, Loader2, Send, CheckCircle, RotateCcw } from 'lucide-react';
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
import { Card } from './ui/card';

type SubmissionResult = {
  success: boolean;
  id: string;
} | null;

export function OrderForm() {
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
      socialMedia: '',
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

  const disclaimerAgreed = form.watch('disclaimerAgreed');
  const previousCustomer = form.watch('previousCustomer');
  const pickupMethod = form.watch('pickupMethod');
  const rentalStartDate = form.watch('rentalStartDate');

  const timeOptions = Array.from({ length: (21 - 5) + 1 }, (_, i) => {
    const hour = 5 + i;
    return `${String(hour).padStart(2, '0')}:00`;
  });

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

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="disclaimerAgreed"
          render={({ field }) => (
            <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4 bg-background/20">
              <FormControl>
                <Checkbox
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </FormControl>
              <div className="space-y-1 leading-none">
                <FormLabel>
                 Saya mengerti bahwa pengisian form ini adalah Permintaan Sewa, bukan konfirmasi booking final.
                </FormLabel>
                <FormMessage />
              </div>
            </FormItem>
          )}
        />
        
        <fieldset disabled={!disclaimerAgreed || isLoading} className="space-y-6">
          <FormField
            control={form.control}
            name="previousCustomer"
            render={({ field }) => (
              <FormItem className={itemGridStyles}>
                <FormLabel className={labelStyles}>Status Penyewa</FormLabel>
                <FormControl className="md:col-span-3">
                  <RadioGroup
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                    className="flex flex-col space-y-1"
                  >
                    <FormItem className="flex items-center space-x-3 space-y-0">
                      <FormControl>
                        <RadioGroupItem value="no" />
                      </FormControl>
                      <FormLabel className="font-normal">Belum pernah sewa (Pelanggan Baru)</FormLabel>
                    </FormItem>
                    <FormItem className="flex items-center space-x-3 space-y-0">
                      <FormControl>
                        <RadioGroupItem value="yes" />
                      </FormControl>
                      <FormLabel className="font-normal">Sudah pernah sewa (Pelanggan Kembali)</FormLabel>
                    </FormItem>
                  </RadioGroup>
                </FormControl>
                <FormMessage className={messageStyles} />
              </FormItem>
            )}
          />

          <AnimatePresence>
            {previousCustomer && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="space-y-6 overflow-hidden"
              >
                {/* Fields for all customers */}
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem className={itemGridStyles}>
                      <FormLabel className={labelStyles}>Nama Lengkap</FormLabel>
                      <FormControl className="md:col-span-3"><Input placeholder="Sesuai KTP" {...field} className={inputStyles} /></FormControl>
                      <FormMessage className={messageStyles} />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem className={itemGridStyles}>
                      <FormLabel className={labelStyles}>No. WhatsApp</FormLabel>
                      <FormControl className="md:col-span-3"><Input type="tel" placeholder="081234567890" {...field} className={inputStyles} /></FormControl>
                      <FormMessage className={messageStyles} />
                    </FormItem>
                  )}
                />

                {/* Fields for returning customers */}
                {previousCustomer === 'yes' && (
                  <FormField
                    control={form.control}
                    name="previousInvoice"
                    render={({ field }) => (
                      <FormItem className={itemGridStyles}>
                        <FormLabel className={labelStyles}>No. Invoice Lama</FormLabel>
                        <FormControl className="md:col-span-3"><Input placeholder="Opsional" {...field} className={inputStyles} /></FormControl>
                        <FormMessage className={messageStyles} />
                      </FormItem>
                    )}
                  />
                )}

                {/* Fields for new customers */}
                {previousCustomer === 'no' && (
                  <div className="space-y-6">
                    <FormField control={form.control} name="email" render={({ field }) => ( <FormItem className={itemGridStyles}><FormLabel className={labelStyles}>Email</FormLabel><FormControl className="md:col-span-3"><Input type="email" placeholder="email@anda.com" {...field} className={inputStyles} /></FormControl><FormMessage className={messageStyles} /></FormItem> )} />
                    <FormField control={form.control} name="ktp" render={({ field }) => ( <FormItem className={itemGridStyles}><FormLabel className={labelStyles}>No. KTP</FormLabel><FormControl className="md:col-span-3"><Input placeholder="16 digit nomor KTP" {...field} className={inputStyles} /></FormControl><FormMessage className={messageStyles} /></FormItem> )} />
                    <FormField control={form.control} name="sim" render={({ field }) => ( <FormItem className={itemGridStyles}><FormLabel className={labelStyles}>No. SIM C</FormLabel><FormControl className="md:col-span-3"><Input placeholder="Nomor SIM C aktif" {...field} className={inputStyles} /></FormControl><FormMessage className={messageStyles} /></FormItem> )} />
                    <FormField control={form.control} name="currentDomicile" render={({ field }) => ( <FormItem className={itemGridStyles}><FormLabel className={labelStyles}>Domisili Sekarang</FormLabel><FormControl className="md:col-span-3"><Input placeholder="cth: Cengkareng Timur" {...field} className={inputStyles} /></FormControl><FormMessage className={messageStyles} /></FormItem> )} />
                    <FormField control={form.control} name="workLocation" render={({ field }) => ( <FormItem className={itemGridStyles}><FormLabel className={labelStyles}>Pekerjaan / Lokasi</FormLabel><FormControl className="md:col-span-3"><Input placeholder="cth: Karyawan Swasta / Kantor di Daan Mogot" {...field} className={inputStyles} /></FormControl><FormMessage className={messageStyles} /></FormItem> )} />
                    <FormField control={form.control} name="socialMedia" render={({ field }) => ( <FormItem className={itemGridStyles}><FormLabel className={labelStyles}>Instagram (Opsional)</FormLabel><FormControl className="md:col-span-3"><Input placeholder="@username" {...field} className={inputStyles} /></FormControl><FormMessage className={messageStyles} /></FormItem> )} />
                  </div>
                )}

                {/* Rental Details */}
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
              </motion.div>
            )}
          </AnimatePresence>
        </fieldset>

        <FormField control={form.control} name="honeypot" render={({ field }) => (<FormItem className="hidden"><FormControl><Input {...field} tabIndex={-1} autoComplete="off" /></FormControl></FormItem>)}/>
        
        {disclaimerAgreed && previousCustomer && (
          <div className="flex flex-col items-center gap-4 pt-4">
              <Button type="submit" disabled={isLoading} size="lg" className="w-full md:w-auto shadow-lg shadow-primary/30 hover:shadow-primary/50 transition-all duration-300">
                {isLoading ? (
                  <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Memproses...</>
                ) : (
                  <><Send className="ml-2 h-4 w-4" /> Ajukan Permintaan Sewa</>
                )}
              </Button>
          </div>
        )}
      </form>
    </Form>
  );
}