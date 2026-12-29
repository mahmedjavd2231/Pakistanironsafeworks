import React from 'react';
import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { SectionHeading } from '@/components/site/SectionHeading';

export const metadata: Metadata = {
  title: 'Privacy Policy | Pakistan Iron Safe Works',
  description: 'Privacy policy and data collection disclosures for Pakistan Iron Safe Works.',
};

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="py-8 sm:py-16 max-w-container mx-auto px-4 sm:px-6 w-full space-y-8">
      <Breadcrumbs items={[{ label: 'Privacy Policy' }]} />

      <SectionHeading
          as="h1"
        eyebrow="LEGAL DISCLOSURE"
        title="Privacy Policy"
      />

      <div className="max-w-3xl prose prose-steel text-sm sm:text-base text-steel-700 space-y-6 leading-relaxed">
        <p>
          At <strong>Pakistan Iron Safe Works</strong> (pakistanironsafeworks.com), accessible from Karachi, Pakistan, one of our main priorities is the privacy of our visitors.
        </p>

        <h2 className="text-lg font-bold text-steel-900 font-display">1. Information We Collect</h2>
        <p>
          When you submit an inquiry via our quotation form or direct messaging channels, we collect the information you voluntarily provide:
        </p>
        <ul className="list-disc ps-5 space-y-1">
          <li>Your full name</li>
          <li>Your phone number or WhatsApp contact number</li>
          <li>Your email address (if provided)</li>
          <li>Your city and required safe dimensions or storage specifications</li>
        </ul>

        <h2 className="text-lg font-bold text-steel-900 font-display">2. How We Use Your Information</h2>
        <p>
          The information collected is used solely to:
        </p>
        <ul className="list-disc ps-5 space-y-1">
          <li>Prepare and provide accurate quotations for your required safe or steel furniture.</li>
          <li>Communicate with you regarding dimensions, pricing, and workshop fabrication schedules.</li>
          <li>Coordinate delivery or showroom inspection in Karachi.</li>
        </ul>
        <p>
          We do not sell, rent, or trade your personal information to third parties or marketing brokers under any circumstances.
        </p>

        <h2 className="text-lg font-bold text-steel-900 font-display">3. Data Retention & Deletion</h2>
        <p>
          Inquiry details are kept strictly for reference during active quotation discussions and past order records. If you wish to have your contact details removed from our records at any time, please contact us at 0333 3814911 or WhatsApp 0300 2224060, and your details will be promptly removed.
        </p>

        <h2 className="text-lg font-bold text-steel-900 font-display">4. Contact Information</h2>
        <p>
          For any questions regarding our privacy practices, you can reach us at:
          <br />
          <strong>Pakistan Iron Safe Works</strong>
          <br />
          Panjrapur Road, Aram Bagh (Furniture Market), Karachi, Pakistan
          <br />
          Phone: +92 333 3814911
          <br />
          WhatsApp: +92 300 2224060
        </p>
      </div>
    </div>
  );
}
