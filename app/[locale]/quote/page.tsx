import React from 'react';
import type { Metadata } from 'next';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { SectionHeading } from '@/components/site/SectionHeading';
import { QuoteForm } from '@/components/site/QuoteForm';
import { Phone, MessageSquare, Clock, MapPin } from 'lucide-react';
import siteConfig from '@/content/site.json';
import { getWhatsAppUrl } from '@/lib/whatsapp';

export const metadata: Metadata = {
  title: 'Request a Quote | Pakistan Iron Safe Works, Karachi',
  description:
    'Get a fast, transparent quote for iron safes, fireproof almirahs, commercial lockers or steel office furniture direct from the Karachi workshop.',
};

export default async function QuotePage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams?: Promise<{ [key: string]: string | undefined }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('quote');
  const search = searchParams ? await searchParams : {};

  const initialNeed = search.need || search.type || 'home-safe';
  const initialLock = (search.lock as any) || 'unsure';
  const initialSize = search.h
    ? {
        h: Number(search.h),
        w: Number(search.w),
        d: Number(search.d),
        unit: (search.unit as any) || 'in',
      }
    : undefined;

  return (
    <div className="py-8 sm:py-16 max-w-container mx-auto px-4 sm:px-6 w-full space-y-10">
      <Breadcrumbs items={[{ label: t('title') }]} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Column: Form (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <SectionHeading
          as="h1"
            eyebrow="DIRECT WORKSHOP QUOTATION"
            title={t('title')}
            lede={t('subtitle')}
          />

          <QuoteForm
            initialNeed={initialNeed}
            initialLock={initialLock}
            initialSize={initialSize}
          />
        </div>

        {/* Right Column: Workshop Direct Reassurance (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white text-steel-900 p-6 sm:p-8 rounded-lg border border-steel-200 shadow-card space-y-6">
            <h2 className="text-xl font-display font-bold text-steel-900 border-b border-steel-100 pb-3">
              Need Faster Service?
            </h2>

            <p className="text-sm text-steel-700 leading-relaxed">
              If you need immediate sizing guidance or have urgent delivery requirements in Karachi, reach out to us directly:
            </p>

            <div className="space-y-4">
              <a
                href={getWhatsAppUrl("Assalam o Alaikum, I need an immediate quote for a safe.")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3.5 rounded bg-whatsapp text-white text-sm font-semibold hover:opacity-95 shadow transition-all"
              >
                <MessageSquare className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
                <div>
                  <span className="block text-[11px] uppercase">Instant Chat</span>
                  <span>WhatsApp: {siteConfig.whatsappDisplay}</span>
                </div>
              </a>

              <a
                href={`tel:${siteConfig.phoneTel}`}
                className="flex items-center gap-3 p-3.5 rounded bg-white border border-steel-300 text-steel-900 text-sm font-semibold hover:bg-steel-50 transition-colors"
              >
                <Phone className="w-5 h-5 text-brass-600 flex-shrink-0" aria-hidden="true" />
                <div>
                  <span className="block text-[11px] uppercase text-steel-600">Direct Workshop Line</span>
                  <span>Call: {siteConfig.phoneDisplay}</span>
                </div>
              </a>
            </div>

            <div className="pt-4 border-t border-steel-100 space-y-3 text-sm text-steel-700">
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-brass-600 mt-0.5 flex-shrink-0" aria-hidden="true" />
                <span>Working Hours: Mon–Sat 11:00 AM – 8:00 PM (Sunday closed)</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-brass-600 mt-0.5 flex-shrink-0" aria-hidden="true" />
                <span>Showroom: Panjrapur Road, Aram Bagh (Furniture Market), Karachi, Pakistan</span>
              </div>
            </div>
          </div>

          <div className="bg-steel-100 p-6 rounded-lg border border-steel-200 text-xs text-steel-700 space-y-2">
            <h2 className="font-bold text-steel-900 uppercase tracking-wider">
              Our Quote Policy:
            </h2>
            <p>
              • All quotations are free and with zero obligation.
            </p>
            <p>
              • We do not share your contact details with any 3rd parties.
            </p>
            <p>
              • Custom orders are confirmed in writing before metal cutting begins.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
