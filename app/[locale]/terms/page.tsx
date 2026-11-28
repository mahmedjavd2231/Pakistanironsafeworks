import React from 'react';
import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { SectionHeading } from '@/components/site/SectionHeading';

export const metadata: Metadata = {
  title: 'Terms & Conditions | Pakistan Iron Safe Works',
  description: 'Terms of service and custom fabrication conditions for Pakistan Iron Safe Works.',
};

export default async function TermsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="py-8 sm:py-16 max-w-container mx-auto px-4 sm:px-6 w-full space-y-8">
      <Breadcrumbs items={[{ label: 'Terms & Conditions' }]} />

      <SectionHeading
          as="h1"
        eyebrow="TERMS OF USE"
        title="Terms & Conditions"
      />

      <div className="max-w-3xl prose prose-steel text-sm sm:text-base text-steel-700 space-y-6 leading-relaxed">
        <p>
          Welcome to the website of <strong>Pakistan Iron Safe Works</strong>. By accessing our website or placing an enquiry, you agree to the following terms and conditions.
        </p>

        <h2 className="text-lg font-bold text-steel-900 font-display">1. Information & Pricing</h2>
        <p>
          All product specifications, illustrations, and descriptions on this website are provided for indicative guidance. Because our safes, vaults, and lockers are custom-manufactured to client specifications, final prices and technical details are confirmed individually via formal quotation.
        </p>

        <h2 className="text-lg font-bold text-steel-900 font-display">2. Custom Fabrication Orders</h2>
        <p>
          Custom orders proceed upon mutual agreement on dimensions, metal gauge, locking mechanism, and finish. Dimensions submitted via our online tools will be confirmed by our workshop team prior to cutting steel plates.
        </p>

        <h2 className="text-lg font-bold text-steel-900 font-display">3. Delivery & Placement</h2>
        <p>
          Heavy safes require careful handling and transport. Delivery coverage, logistics arrangements, and on-site positioning are arranged individually with clients in Karachi and across Pakistan.
        </p>

        <h2 className="text-lg font-bold text-steel-900 font-display">4. Intellectual Property</h2>
        <p>
          The brand name Pakistan Iron Safe Works, custom safe designs, graphics, and website content are the property of Pakistan Iron Safe Works. Unauthorized reproduction is prohibited.
        </p>
      </div>
    </div>
  );
}
