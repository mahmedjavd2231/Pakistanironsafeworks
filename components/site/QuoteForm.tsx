'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { QuoteInputSchema, type QuoteInput } from '@/lib/schema';
import { useTranslations } from 'next-intl';
import { getWhatsAppUrl } from '@/lib/whatsapp';
import { MessageSquare, CheckCircle, AlertCircle, Send } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface QuoteFormProps {
  initialNeed?: string;
  initialSize?: { h?: number; w?: number; d?: number; unit?: 'in' | 'cm' };
  initialLock?: 'key' | 'digital' | 'combination' | 'unsure';
}

export function QuoteForm({ initialNeed = 'home-safe', initialSize, initialLock = 'unsure' }: QuoteFormProps) {
  const t = useTranslations('quote');
  const [isSuccess, setIsSuccess] = useState(false);
  const [submittedLead, setSubmittedLead] = useState<QuoteInput | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<QuoteInput>({
    resolver: zodResolver(QuoteInputSchema),
    defaultValues: {
      city: 'Karachi',
      need: initialNeed as any,
      quantity: 1,
      lock: initialLock,
      size: initialSize || { unit: 'in' },
      consent: true,
      website: '',
    },
  });

  const onSubmit = async (data: QuoteInput) => {
    setServerError(null);
    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const json = await res.json();
      if (!res.ok || !json.ok) {
        throw new Error(json.message || 'Error submitting quote');
      }

      setSubmittedLead(data);
      setIsSuccess(true);
      reset();
    } catch (err: any) {
      setServerError(err.message || 'Failed to submit quote request. Please call or WhatsApp us.');
    }
  };

  if (isSuccess && submittedLead) {
    const continuationText = `Assalam o Alaikum, I just submitted a quote on your website:
- Name: ${submittedLead.name}
- Product: ${submittedLead.need}
- Quantity: ${submittedLead.quantity}
- Phone: ${submittedLead.phone}
Please confirm receipt and share pricing.`;
    const waUrl = getWhatsAppUrl(continuationText);

    return (
      <div className="bg-white border border-steel-200 rounded-lg p-8 sm:p-10 text-center shadow-elevated animate-fade-up">
        <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-10 h-10" />
        </div>

        <h3 className="text-2xl font-display font-bold text-steel-900 mb-2">
          {t('successTitle')}
        </h3>

        <p className="text-steel-600 max-w-md mx-auto mb-8 leading-relaxed">
          {t('successMessage')}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-whatsapp text-white font-semibold shadow hover:opacity-95 transition-opacity"
          >
            <MessageSquare className="w-5 h-5" />
            <span>{t('continueWhatsApp')}</span>
          </a>

          <button
            type="button"
            onClick={() => setIsSuccess(false)}
            className="text-xs text-steel-600 hover:text-steel-900 underline"
          >
            Submit another inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white border border-steel-200 rounded-lg p-6 sm:p-8 shadow-card space-y-6"
      noValidate
    >
      {/* Honeypot field (hidden from real users) */}
      <input
        type="text"
        {...register('website')}
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
      />

      {serverError && (
        <div className="p-4 rounded bg-red-50 border border-red-200 text-red-700 text-sm flex items-start gap-2">
          <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <span>{serverError}</span>
        </div>
      )}

      {/* Name and Phone */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="qf-1" className="block text-xs font-bold uppercase tracking-wider text-steel-800 mb-1">
            {t('name')}
          </label>
          <input
                id="qf-1"
            type="text"
            placeholder="Muhammad Ahmed"
            {...register('name')}
            className={`w-full px-4 py-2.5 rounded border text-sm text-steel-900 focus:outline-none focus:ring-2 focus:ring-brass-500 ${
              errors.name ? 'border-red-500 bg-red-50/30' : 'border-steel-300 bg-white'
            }`}
          />
          {errors.name && (
            <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="qf-2" className="block text-xs font-bold uppercase tracking-wider text-steel-800 mb-1">
            {t('phone')}
          </label>
          <input
                id="qf-2"
            type="tel"
            inputMode="tel"
            placeholder="0333 1234567"
            {...register('phone')}
            className={`w-full px-4 py-2.5 rounded border text-sm text-steel-900 focus:outline-none focus:ring-2 focus:ring-brass-500 ${
              errors.phone ? 'border-red-500 bg-red-50/30' : 'border-steel-300 bg-white'
            }`}
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>
          )}
        </div>
      </div>

      {/* Email & City */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="qf-3" className="block text-xs font-bold uppercase tracking-wider text-steel-800 mb-1">
            {t('email')}
          </label>
          <input
                id="qf-3"
            type="email"
            placeholder="name@example.com"
            {...register('email')}
            className="w-full px-4 py-2.5 rounded border border-steel-300 text-sm text-steel-900 bg-white focus:outline-none focus:ring-2 focus:ring-brass-500"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="qf-4" className="block text-xs font-bold uppercase tracking-wider text-steel-800 mb-1">
            {t('city')}
          </label>
          <input
                id="qf-4"
            type="text"
            defaultValue="Karachi"
            {...register('city')}
            className="w-full px-4 py-2.5 rounded border border-steel-300 text-sm text-steel-900 bg-white focus:outline-none focus:ring-2 focus:ring-brass-500"
          />
        </div>
      </div>

      {/* Need and Quantity */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="sm:col-span-2">
          <label htmlFor="qf-5" className="block text-xs font-bold uppercase tracking-wider text-steel-800 mb-1">
            {t('need')}
          </label>
          <select
                id="qf-5"
            {...register('need')}
            className="w-full px-4 py-2.5 rounded border border-steel-300 text-sm text-steel-900 bg-white focus:outline-none focus:ring-2 focus:ring-brass-500"
          >
            <option value="home-safe">Home Iron Safe</option>
            <option value="shop-safe">Shop Cash Safe</option>
            <option value="fireproof-almirah">Fireproof Almirah</option>
            <option value="vault">Burglary-Resistant Vault Door</option>
            <option value="staff-lockers">Staff Lockers (Multi-Door)</option>
            <option value="file-cabinets">File Cabinets</option>
            <option value="office-tables">Steel Office Tables</option>
            <option value="other">Other Custom Iron / Steel Fabrication</option>
          </select>
        </div>

        <div>
          <label htmlFor="qf-6" className="block text-xs font-bold uppercase tracking-wider text-steel-800 mb-1">
            {t('quantity')}
          </label>
          <input
                id="qf-6"
            type="number"
            min={1}
            max={1000}
            defaultValue={1}
            {...register('quantity')}
            className="w-full px-4 py-2.5 rounded border border-steel-300 text-sm text-steel-900 bg-white focus:outline-none focus:ring-2 focus:ring-brass-500"
          />
        </div>
      </div>

      {/* Lock preference */}
      <div>
        <label htmlFor="qf-7" className="block text-xs font-bold uppercase tracking-wider text-steel-800 mb-1">
          {t('lock')}
        </label>
        <select
                id="qf-7"
          {...register('lock')}
          className="w-full px-4 py-2.5 rounded border border-steel-300 text-sm text-steel-900 bg-white focus:outline-none focus:ring-2 focus:ring-brass-500"
        >
          <option value="unsure">Consult Workshop / Unsure</option>
          <option value="key">Key Lock (Heavy-Duty Double Bit)</option>
          <option value="digital">Digital Electronic Keypad</option>
          <option value="combination">Mechanical Combination Dial</option>
        </select>
      </div>

      {/* Message */}
      <div>
        <label htmlFor="qf-8" className="block text-xs font-bold uppercase tracking-wider text-steel-800 mb-1">
          {t('message')}
        </label>
        <textarea
                id="qf-8"
          rows={3}
          placeholder="e.g. Dimensions approx 36x24x18 inches, 2 shelves, delivery needed to Clifton Karachi..."
          {...register('message')}
          className="w-full px-4 py-2.5 rounded border border-steel-300 text-sm text-steel-900 bg-white focus:outline-none focus:ring-2 focus:ring-brass-500"
        />
      </div>

      {/* Consent */}
      <div className="flex items-start gap-2.5">
        <input
          type="checkbox"
          id="consent-check"
          {...register('consent')}
          className="mt-1 w-4 h-4 rounded text-signal-600 focus:ring-brass-500 border-steel-300"
        />
        <label htmlFor="consent-check" className="text-xs text-steel-600 select-none cursor-pointer">
          {t('consent')}
        </label>
      </div>
      {errors.consent && (
        <p className="text-xs text-red-600">{errors.consent.message}</p>
      )}

      {/* Submit Button */}
      <Button
        type="submit"
        variant="primary"
        size="lg"
        isLoading={isSubmitting}
        className="w-full"
      >
        <Send className="w-4 h-4 me-2" />
        <span>{isSubmitting ? t('submitting') : t('submit')}</span>
      </Button>

      <p className="text-center text-[11px] text-steel-600">
        {t('reassurance')}
      </p>
    </form>
  );
}
