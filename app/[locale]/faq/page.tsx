import React from 'react';
import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { SectionHeading } from '@/components/site/SectionHeading';
import faqData from '@/content/faq.json';
import { getFaqJsonLd } from '@/lib/seo';
import { ChevronDown, MessageSquare, Phone } from 'lucide-react';
import { getWhatsAppUrl } from '@/lib/whatsapp';
import siteConfig from '@/content/site.json';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions (FAQ) | Pakistan Iron Safe Works Karachi',
  description:
    'Answers to common questions regarding custom safe sizing, fire ratings, delivery outside Karachi, showroom hours, and steel thickness.',
};

export default async function FaqPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const isUrdu = locale === 'ur';
  const faqJsonLd = getFaqJsonLd(faqData, locale);

  return (
    <div className="py-8 sm:py-16 max-w-container mx-auto px-4 sm:px-6 w-full space-y-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <Breadcrumbs items={[{ label: isUrdu ? 'عام سوالات' : 'FAQ' }]} />

      <div>
        <SectionHeading
          as="h1"
          eyebrow="CLEAR & HONEST ANSWERS"
          title={isUrdu ? 'عام پوچھے جانے والے سوالات' : 'Frequently Asked Questions'}
          lede={
            isUrdu
              ? 'کسٹم سائزنگ، فائر ریزسٹنس، لاک سسٹم اور ڈلیوری کے حوالے سے تمام ضروری معلومات۔'
              : 'Everything you need to know about our custom iron safes, fireproof almirahs, commercial lockers and showroom hours in Karachi.'
          }
        />
      </div>

      <div className="max-w-3xl space-y-4">
        {faqData.map((faq, idx) => (
          <details
            key={idx}
            className="group bg-white border border-steel-200 rounded-lg p-5 shadow-sm text-start [&_summary::-webkit-details-marker]:hidden"
          >
            <summary className="flex items-center justify-between font-display font-bold text-lg text-steel-900 cursor-pointer select-none">
              <span>{isUrdu && faq.q_ur ? faq.q_ur : faq.q}</span>
              <ChevronDown className="w-5 h-5 shrink-0 text-steel-600 group-open:rotate-180 motion-safe:transition-transform duration-200" aria-hidden="true" />
            </summary>
            <p className="mt-3 text-sm text-steel-600 leading-relaxed border-t border-steel-100 pt-3">
              {isUrdu && faq.a_ur ? faq.a_ur : faq.a}
            </p>
          </details>
        ))}
      </div>

      {/* Still have questions? */}
      <div className="bg-steel-100 p-8 rounded-lg border border-steel-200 text-center space-y-4 max-w-3xl">
        <h2 className="text-xl font-display font-bold text-steel-900">
          Have a Question Not Listed Here?
        </h2>
        <p className="text-sm text-steel-600 max-w-md mx-auto">
          Contact our workshop directly. We are always happy to discuss metal gauges, lock capabilities, and specific installations.
        </p>
        <div className="pt-2 flex flex-wrap justify-center gap-4">
          <a
            href={getWhatsAppUrl("Assalam o Alaikum, I have a specific question about your safes.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded bg-whatsapp text-white text-xs font-semibold shadow hover:opacity-95"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Ask on WhatsApp</span>
          </a>

          <a
            href={`tel:${siteConfig.phoneTel}`}
            className="inline-flex items-center gap-2 px-5 py-3 rounded bg-steel-900 text-white text-xs font-semibold hover:bg-steel-800"
          >
            <Phone className="w-4 h-4 text-brass-300" />
            <span>Call {siteConfig.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
