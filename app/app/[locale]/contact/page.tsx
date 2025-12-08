'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import * as z from 'zod';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';

const contactSchema = z.object({
  firstName: z.string().min(2),
  lastName: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  message: z.string().min(10),
  terms: z.boolean().refine((val) => val === true),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function ContactPage() {
  const t = useTranslations();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
    setValue,
    watch,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      terms: false,
    },
  });

  const termsAccepted = watch('terms');

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        setSubmitStatus('success');
        reset();
        setTimeout(() => setSubmitStatus('idle'), 5000);
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      console.error('Contact form error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactMethods = [
    {
      icon: Mail,
      title: t('contact.info.email'),
      description: t('contact.description'),
      contact: t('contact.info.email'),
    },
    {
      icon: Phone,
      title: t('nav.contact'),
      description: t('contact.description'),
      contact: t('contact.info.phone'),
    },
    {
      icon: MapPin,
      title: t('contact.info.address'),
      description: t('contact.description'),
      contact: t('contact.info.address'),
    },
  ];

  return (
    <div className="min-h-screen">
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 py-4 lg:py-8">
            <Badge
              variant="outline"
              className="bg-card w-fit gap-1 px-3 text-sm font-normal tracking-tight shadow-sm"
            >
              <Mail className="size-4" />
              <span>{t('nav.contact')}</span>
            </Badge>
            <h1 className="text-3xl leading-tight tracking-tight md:text-4xl lg:text-6xl">
              {t('pages.contact.title')}
            </h1>
            <p className="text-muted-foreground max-w-[600px] tracking-[-0.32px]">
              {t('pages.contact.subtitle')}
            </p>
          </div>

          <div className="flex justify-between gap-10 py-12 max-md:flex-col">
            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-1 flex-col gap-6">
              <div className="space-y-2">
                <Label className="text-sm font-normal" htmlFor="firstName">
                  {t('contact.form.firstName')}
                </Label>
                <Input
                  id="firstName"
                  type="text"
                  className={`border-border bg-card ${errors.firstName ? 'border-red-500' : ''}`}
                  {...register('firstName')}
                />
                {errors.firstName && (
                  <p className="text-sm text-red-500">{t('contact.form.firstNameRequired')}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-normal" htmlFor="lastName">
                  {t('contact.form.lastName')}
                </Label>
                <Input
                  id="lastName"
                  type="text"
                  className={`border-border bg-card ${errors.lastName ? 'border-red-500' : ''}`}
                  {...register('lastName')}
                />
                {errors.lastName && (
                  <p className="text-sm text-red-500">{t('contact.form.lastNameRequired')}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-normal" htmlFor="email">
                  {t('contact.form.email')}
                </Label>
                <Input
                  id="email"
                  type="email"
                  className={`border-border bg-card ${errors.email ? 'border-red-500' : ''}`}
                  {...register('email')}
                />
                {errors.email && (
                  <p className="text-sm text-red-500">{t('contact.form.emailInvalid')}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-normal" htmlFor="phone">
                  {t('contact.form.phone')}
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  className="border-border bg-card"
                  {...register('phone')}
                />
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-normal" htmlFor="message">
                  {t('contact.form.message')}
                </Label>
                <Textarea
                  id="message"
                  rows={4}
                  placeholder={t('contact.form.message')}
                  className={`border-border bg-card ${errors.message ? 'border-red-500' : ''}`}
                  {...register('message')}
                />
                {errors.message && (
                  <p className="text-sm text-red-500">{t('contact.form.messageRequired')}</p>
                )}
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="terms"
                  checked={termsAccepted}
                  onCheckedChange={(checked) => setValue('terms', checked as boolean)}
                />
                <Label
                  htmlFor="terms"
                  className="text-sm font-normal peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  {t('footer.dataProtection')}
                </Label>
              </div>

              {submitStatus === 'success' && (
                <div className="rounded-md bg-green-50 p-4 text-sm text-green-800">
                  {t('contact.form.success')}
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="rounded-md bg-red-50 p-4 text-sm text-red-800">
                  {t('contact.form.error')}
                </div>
              )}

              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? '...' : t('contact.form.submit')}
              </Button>
            </form>

            <div className="grid flex-1 gap-6 self-start lg:grid-cols-2">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Mail className="size-5" />
                  <h3 className="text-2xl tracking-[-0.96px]">{t('contact.form.email')}</h3>
                </div>
                <div className="space-y-2 tracking-[-0.32px]">
                  <p className="text-muted-foreground text-sm">{t('contact.description')}</p>
                  <div className="text-muted-foreground text-sm">
                    <a href={`mailto:${t('contact.info.email')}`} className="hover:underline">
                      {t('contact.info.email')}
                    </a>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Phone className="size-5" />
                  <h3 className="text-2xl tracking-[-0.96px]">{t('contact.form.phone')}</h3>
                </div>
                <div className="space-y-2 tracking-[-0.32px]">
                  <p className="text-muted-foreground text-sm">{t('contact.description')}</p>
                  <div className="text-muted-foreground text-sm">
                    <a href={`tel:${t('contact.info.phone')}`} className="hover:underline">
                      {t('contact.info.phone')}
                    </a>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <MapPin className="size-5" />
                  <h3 className="text-2xl tracking-[-0.96px]">Address</h3>
                </div>
                <div className="space-y-2 tracking-[-0.32px]">
                  <p className="text-muted-foreground text-sm">{t('contact.info.address')}</p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Clock className="size-5" />
                  <h3 className="text-2xl tracking-[-0.96px]">{t('contact.info.hours.title')}</h3>
                </div>
                <div className="space-y-2 tracking-[-0.32px]">
                  <p className="text-muted-foreground text-sm">
                    {t('contact.info.hours.weekdays')}
                  </p>
                  <p className="text-muted-foreground text-sm">
                    {t('contact.info.hours.saturday')}
                  </p>
                  <p className="text-muted-foreground text-sm">{t('contact.info.hours.sunday')}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-96 bg-muted border border-border rounded-lg flex items-center justify-center">
            <p className="text-muted-foreground">Google Maps integration placeholder</p>
          </div>
        </div>
      </section>
    </div>
  );
}
