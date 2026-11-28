import React from 'react';
import type { Metadata } from 'next';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { SectionHeading } from '@/components/site/SectionHeading';
import { SizeCustomizer } from '@/components/site/SizeCustomizer';
import { Link } from '@/i18n/routing';
import { Ruler, ShieldCheck, Lock, Sparkles, CheckCircle2, MessageSquare } from 'lucide-react';
import { getWhatsAppUrl } from '@/lib/whatsapp';

export const metadata: Metadata = {
  title: 'Custom-Made Safes & Lockers in Karachi | Pakistan Iron Safe Works',
  description:
    'Order custom-dimension iron safes, made-to-measure fireproof almirahs, and multi-compartment lockers manufactured in Karachi to your exact requirements.',
};

export default async function CustomSafesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('customSafes');

  return (
    <div className="py-8 sm:py-16 max-w-container mx-auto px-4 sm:px-6 w-full space-y-16">
      <Breadcrumbs items={[{ label: t('title') }]} />

      {/* Hero / Header */}
      <div>
        <SectionHeading
          as="h1"
          eyebrow="MADE TO MEASURE IN KARACHI"
          title={t('title')}
          lede={t('subtitle')}
        />
      </div>

      {/* Interactive Size Customizer */}
      <div id="customizer">
        <SizeCustomizer />
      </div>

      {/* Why Custom Section */}
      <div className="bg-steel-100 p-8 sm:p-12 rounded-lg border border-steel-200">
        <h2 className="text-2xl sm:text-3xl font-display font-bold text-steel-900 mb-6">
          {t('whyTitle')}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-md shadow-sm border border-steel-200">
            <div className="w-10 h-10 rounded bg-steel-50 border border-steel-100 text-steel-800 flex items-center justify-center mb-4">
              <Ruler className="w-5 h-5" />
            </div>
            <h3 className="font-display font-bold text-lg text-steel-900 mb-2">
              Exact Fit for Your Space
            </h3>
            <p className="text-sm text-steel-600 leading-relaxed">
              {t('why1')}
            </p>
          </div>

          <div className="bg-white p-6 rounded-md shadow-sm border border-steel-200">
            <div className="w-10 h-10 rounded bg-steel-50 border border-steel-100 text-steel-800 flex items-center justify-center mb-4">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-display font-bold text-lg text-steel-900 mb-2">
              Tailored Protection Level
            </h3>
            <p className="text-sm text-steel-600 leading-relaxed">
              {t('why2')}
            </p>
          </div>

          <div className="bg-white p-6 rounded-md shadow-sm border border-steel-200">
            <div className="w-10 h-10 rounded bg-steel-50 border border-steel-100 text-steel-800 flex items-center justify-center mb-4">
              <Lock className="w-5 h-5" />
            </div>
            <h3 className="font-display font-bold text-lg text-steel-900 mb-2">
              Flexible Internal Compartments
            </h3>
            <p className="text-sm text-steel-600 leading-relaxed">
              {t('why3')}
            </p>
          </div>
        </div>
      </div>

      {/* What You Can Customize Checklist */}
      <div className="space-y-6">
        <h2 className="text-2xl sm:text-3xl font-display font-bold text-steel-900">
          What You Can Customize
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            'Exact external height, width, and depth (inches or cm)',
            'Steel plate thickness for doors and body',
            'Internal layout: adjustable shelves, secret drawers, or lockboxes',
            'Lock mechanism: manual double-bit key, digital keypad, or dial',
            'Wall or floor anchor bolt holes for anti-theft anchoring',
            'Color finish: industrial charcoal, steel grey, cream, or navy',
          ].map((item, idx) => (
            <div
              key={idx}
              className="flex items-start gap-3 p-4 rounded bg-white border border-steel-200 shadow-sm"
            >
              <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
              <span className="text-sm text-steel-800 font-medium">{item}</span>
            </div>
          ))}
        </div>
        <p className="text-xs text-steel-600 italic">
          * Options depend on the model and structural feasibility — we will confirm exact engineering specifications with you before fabrication.
        </p>
      </div>

      {/* CTA Band */}
      <div className="bg-brass-500 text-steel-950 p-8 sm:p-10 rounded-lg text-center space-y-4 border border-brass-600">
        <h2 className="text-2xl sm:text-3xl font-display font-bold text-steel-950">
          Ready to Discuss Your Custom Dimensions?
        </h2>
        <p className="text-steel-950 max-w-xl mx-auto text-sm sm:text-base">
          Send us your measurements or architectural drawings on WhatsApp for an immediate assessment.
        </p>
        <div className="pt-2 flex flex-wrap justify-center gap-4">
          <a
            href={getWhatsAppUrl("Assalam o Alaikum, I would like to order a custom-sized safe.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded bg-whatsapp text-white font-semibold text-sm shadow"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Chat on WhatsApp</span>
          </a>
          <Link
            href="/quote"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded bg-signal-600 hover:bg-signal-700 text-white font-semibold text-sm shadow"
          >
            <span>Request Written Quote</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
