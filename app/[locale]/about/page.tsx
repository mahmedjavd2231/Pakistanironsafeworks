import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { setRequestLocale } from 'next-intl/server';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { SectionHeading } from '@/components/site/SectionHeading';
import { Link } from '@/i18n/routing';
import { ShieldCheck, Ruler, Award, MapPin, Phone, MessageSquare } from 'lucide-react';
import siteConfig from '@/content/site.json';
import { getWhatsAppUrl } from '@/lib/whatsapp';
import { getSiteSettings } from '@/lib/settings';

export const metadata: Metadata = {
  title: 'About Us | Pakistan Iron Safe Works Karachi',
  description:
    'Learn about Pakistan Iron Safe Works — premier manufacturer of heavy-duty iron safes, vaults, fireproof almirahs and steel office furniture in Aram Bagh, Karachi.',
};

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const isUrdu = locale === 'ur';
  const siteSettings = await getSiteSettings();

  return (
    <div className="py-8 sm:py-16 max-w-container mx-auto px-4 sm:px-6 w-full space-y-16">
      <Breadcrumbs items={[{ label: isUrdu ? 'ہمارے بارے میں' : 'About Us' }]} />

      {/* Header */}
      <div>
        <SectionHeading
          as="h1"
          eyebrow="ESTABLISHED KARACHI MANUFACTURER"
          title={isUrdu ? 'پاکستان آئرن سیف ورکس کے بارے میں' : 'About Pakistan Iron Safe Works'}
          lede={
            isUrdu
              ? 'پاکستان آئرن سیف ورکس اعلیٰ معیار کے سکیورٹی آلات کا ایک ممتاز مینوفیکچرر اور ڈیزائنر ہے۔ درستگی پر مبنی انجینئرنگ، پائیداری اور اعتماد کی بنیاد پر ہم کاروباری اداروں، اداروں اور گھریلو صارفین کے لیے محفوظ لوہے کی تجوریاں اور کمرشل اسٹوریج حل تیار کرتے ہیں۔'
              : 'Pakistan Iron Safe Works is a premier manufacturer and designer of high-grade security equipment. Built on a foundation of precision engineering, durability and trust, we specialise in high-security iron safes and commercial storage solutions for businesses, institutions and residential clients.'
          }
        />
      </div>

      {/* Visual & Story Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 relative aspect-[4/3] rounded-lg overflow-hidden border-2 border-steel-200 shadow-card bg-steel-50">
          <Image
            src={siteSettings.heroImage}
            alt="Pakistan Iron Safe Works Workshop Display"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>

        <div className="lg:col-span-6 space-y-4 text-steel-700 leading-relaxed text-sm sm:text-base">
          <h2 className="text-2xl font-display font-bold text-steel-900">
            {isUrdu ? 'ہماری کہانی اور کاریگری' : 'Our Story & Karachi Craftsmanship'}
          </h2>
          <p>
            Operating out of the historic Furniture Market in Aram Bagh, Karachi, our workshop has dedicated itself to solid metal fabrication. We reject hollow thin-gauge alternatives in favor of genuine plate steel and structural integrity.
          </p>
          <p>
            Whether creating a single compact safe for a family residence to store jewelry and cash, or fabricating dozens of heavy-duty staff lockers for an industrial factory, our dedication to precision measurements remains unchanged.
          </p>
          <p className="font-semibold text-steel-900">
            &ldquo;Tell us the size. We&apos;ll build it.&rdquo; — that is our guiding promise to every client.
          </p>
        </div>
      </div>

      {/* 3 Core Values */}
      <div className="bg-steel-100 p-8 sm:p-12 rounded-lg border border-steel-200">
        <h2 className="text-2xl sm:text-3xl font-display font-bold text-steel-900 text-center mb-8">
          Our Core Principles
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-md shadow-sm border border-steel-200">
            <div aria-hidden="true" className="w-12 h-12 rounded bg-steel-50 border border-steel-100 text-steel-800 flex items-center justify-center mb-4">
              <Ruler className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-display font-bold text-steel-900 mb-2">
              Custom Precision
            </h3>
            <p className="text-xs sm:text-sm text-steel-600 leading-relaxed">
              Every safe is built to measure. We fabricate according to client dimensions and storage requirements down to the millimeter.
            </p>
          </div>

          <div className="bg-white p-6 rounded-md shadow-sm border border-steel-200">
            <div aria-hidden="true" className="w-12 h-12 rounded bg-steel-50 border border-steel-100 text-steel-800 flex items-center justify-center mb-4">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-display font-bold text-steel-900 mb-2">
              Superior Build Quality
            </h3>
            <p className="text-xs sm:text-sm text-steel-600 leading-relaxed">
              We build exclusively using high-grade structural metal, reinforced interlocking door rebates, and reliable locking mechanisms.
            </p>
          </div>

          <div className="bg-white p-6 rounded-md shadow-sm border border-steel-200">
            <div aria-hidden="true" className="w-12 h-12 rounded bg-steel-50 border border-steel-100 text-steel-800 flex items-center justify-center mb-4">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-display font-bold text-steel-900 mb-2">
              Trusted Reliability
            </h3>
            <p className="text-xs sm:text-sm text-steel-600 leading-relaxed">
              Proven track record across Karachi with verified 4.1★ rating on Google Business. Honesty in metal thickness and lock capabilities.
            </p>
          </div>
        </div>
      </div>

      {/* Verified Business Facts */}
      <div className="space-y-4">
        <h2 className="text-2xl font-display font-bold text-steel-900">
          Verified Business Profile
        </h2>
        <div className="rounded border border-steel-200 overflow-hidden text-sm">
          <table className="w-full divide-y divide-steel-200">
            <tbody className="divide-y divide-steel-200 bg-white">
              <tr>
                <td className="px-4 py-3 font-semibold text-steel-900 w-1/3 bg-steel-50">Legal Name</td>
                <td className="px-4 py-3 text-steel-700">{siteConfig.name} ({siteConfig.short})</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-semibold text-steel-900 w-1/3 bg-steel-50">Tagline</td>
                <td className="px-4 py-3 text-steel-700">{siteConfig.tagline}</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-semibold text-steel-900 w-1/3 bg-steel-50">Showroom Address</td>
                <td className="px-4 py-3 text-steel-700">{siteConfig.address.line1}, {siteConfig.address.line2}, {siteConfig.address.city}</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-semibold text-steel-900 w-1/3 bg-steel-50">Hours</td>
                <td className="px-4 py-3 text-steel-700">Mon–Sat 11:00 AM – 8:00 PM (Closed Sunday)</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-semibold text-steel-900 w-1/3 bg-steel-50">Google Rating</td>
                <td className="px-4 py-3 text-steel-700">4.1 ★ based on 15 verified client reviews</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* CTA Box */}
      <div className="bg-brass-500 text-steel-950 p-8 sm:p-10 rounded-lg text-center space-y-4 border border-brass-600">
        <h2 className="text-2xl sm:text-3xl font-display font-bold text-steel-950">
          Visit Our Aram Bagh Showroom
        </h2>
        <p className="text-steel-950 max-w-lg mx-auto text-sm sm:text-base">
          Come see our physical inventory, touch the metal, and discuss your custom requirements in person.
        </p>
        <div className="pt-2 flex flex-wrap justify-center gap-4">
          <Link
            href="/contact"
            className="px-6 py-3.5 rounded bg-steel-950 text-white font-bold text-sm uppercase tracking-wider hover:bg-steel-900 shadow"
          >
            Showroom Directions & Hours
          </Link>
          <a
            href={getWhatsAppUrl("Assalam o Alaikum, I would like to visit your showroom.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded bg-whatsapp text-white font-bold text-sm uppercase tracking-wider hover:opacity-95 shadow"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Message on WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
