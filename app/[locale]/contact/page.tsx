import React from 'react';
import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { SectionHeading } from '@/components/site/SectionHeading';
import { MapEmbed } from '@/components/site/MapEmbed';
import { Phone, MessageSquare, MapPin, Clock, ExternalLink } from 'lucide-react';
import siteConfig from '@/content/site.json';
import { getWhatsAppUrl } from '@/lib/whatsapp';
import { Link } from '@/i18n/routing';

export const metadata: Metadata = {
  title: 'Contact Us & Showroom Location | Pakistan Iron Safe Works Karachi',
  description:
    'Visit Pakistan Iron Safe Works in Furniture Market, Aram Bagh, Karachi. Call 0333 3814911 or WhatsApp 0300 2224060 for pricing and custom safe orders.',
};

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const isUrdu = locale === 'ur';

  return (
    <div className="py-8 sm:py-16 max-w-container mx-auto px-4 sm:px-6 w-full space-y-12">
      <Breadcrumbs items={[{ label: isUrdu ? 'رابطہ' : 'Contact Us' }]} />

      <div>
        <SectionHeading
          as="h1"
          eyebrow="GET IN TOUCH"
          title={isUrdu ? 'رابطہ اور شو روم کی تفصیلات' : 'Visit or Contact Us'}
          lede={
            isUrdu
              ? 'آرام باغ کراچی میں ہمارے شو روم تشریف لائیں یا فون / واٹس ایپ پر فوری رابطہ کریں۔'
              : 'Walk in to our Aram Bagh showroom in Karachi or reach out via phone / WhatsApp for immediate consultations and quotations.'
          }
        />
      </div>

      {/* 4 Contact Channels Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Phone */}
        <a
          href={`tel:${siteConfig.phoneTel}`}
          className="bg-white p-6 rounded-lg border border-steel-200 shadow-sm hover:shadow-card hover:border-steel-400 transition-all flex flex-col justify-between"
        >
          <div>
            <div className="w-10 h-10 rounded bg-steel-50 border border-steel-100 text-steel-800 flex items-center justify-center mb-4">
              <Phone className="w-5 h-5" />
            </div>
            <h2 className="text-base font-display font-bold text-steel-900 mb-1">
              Direct Workshop Phone
            </h2>
            <p className="text-lg font-bold text-signal-700">
              {siteConfig.phoneDisplay}
            </p>
          </div>
          <span className="mt-4 text-xs font-semibold text-steel-600">
            Tap to call directly →
          </span>
        </a>

        {/* WhatsApp */}
        <a
          href={getWhatsAppUrl("Assalam o Alaikum, I would like to inquire about your products.")}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-white p-6 rounded-lg border border-steel-200 shadow-sm hover:shadow-card hover:border-whatsapp transition-all flex flex-col justify-between group"
        >
          <div>
            <div className="w-10 h-10 rounded bg-whatsapp text-white flex items-center justify-center mb-4">
              <MessageSquare className="w-5 h-5" />
            </div>
            <h2 className="text-base font-display font-bold text-steel-900 mb-1">
              WhatsApp Chat
            </h2>
            <p className="text-lg font-bold text-whatsapp">
              {siteConfig.whatsappDisplay}
            </p>
          </div>
          <span className="mt-4 text-xs font-semibold text-whatsapp group-hover:underline">
            Start WhatsApp Chat →
          </span>
        </a>

        {/* Address */}
        <div className="bg-white p-6 rounded-lg border border-steel-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="w-10 h-10 rounded bg-steel-50 border border-steel-100 text-steel-800 flex items-center justify-center mb-4">
              <MapPin className="w-5 h-5" />
            </div>
            <h2 className="text-base font-display font-bold text-steel-900 mb-1">
              Aram Bagh Showroom
            </h2>
            <p className="text-xs sm:text-sm text-steel-600 leading-relaxed">
              {siteConfig.address.line1}, {siteConfig.address.line2}, {siteConfig.address.city}
            </p>
          </div>
          <span className="mt-4 text-xs font-semibold text-brass-600">
            Furniture Market Karachi
          </span>
        </div>

        {/* Hours */}
        <div className="bg-white p-6 rounded-lg border border-steel-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="w-10 h-10 rounded bg-steel-50 border border-steel-100 text-steel-800 flex items-center justify-center mb-4">
              <Clock className="w-5 h-5" />
            </div>
            <h2 className="text-base font-display font-bold text-steel-900 mb-1">
              Working Hours
            </h2>
            <p className="text-xs sm:text-sm text-steel-600 leading-relaxed">
              Mon–Sat: 11:00 AM – 8:00 PM<br />
              Sunday: Closed
            </p>
          </div>
          <span className="mt-4 text-xs font-semibold text-emerald-700">
            Open 6 Days a Week
          </span>
        </div>
      </div>

      {/* Map & Direction Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8">
          <h2 className="text-xl sm:text-2xl font-display font-bold text-steel-900 mb-4">
            Interactive Location Map
          </h2>
          <MapEmbed />
        </div>

        <div className="lg:col-span-4 bg-steel-100 p-6 sm:p-8 rounded-lg border border-steel-200 space-y-6">
          <h2 className="text-lg font-display font-bold text-steel-900">
            Visiting Instructions
          </h2>
          <p className="text-xs sm:text-sm text-steel-600 leading-relaxed">
            We are located in the heart of Aram Bagh Furniture Market on Panjrapur Road. You can easily find parking along the market access lanes.
          </p>

          <div className="pt-2">
            <Link
              href="/quote"
              className="w-full flex items-center justify-center gap-2 px-5 py-3.5 rounded bg-signal-600 hover:bg-signal-700 text-white font-bold text-xs uppercase tracking-wider shadow transition-colors"
            >
              <span>Submit Online Quote Form</span>
            </Link>
          </div>

          {siteConfig.social.facebook && (
            <div className="pt-2 border-t border-steel-200">
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-steel-700 hover:text-steel-900"
              >
                <span>Follow our Facebook Page</span>
                <ExternalLink className="w-3.5 h-3.5 text-brass-500" />
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
