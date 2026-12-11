import React from 'react';
import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import siteConfig from '@/content/site.json';
import { DesignBuilder } from '@/components/site/builder/DesignBuilder';

export const metadata: Metadata = {
  title: 'Design Your Own Safe, Almirah, Locker or Cabinet | Pakistan Iron Safe Works',
  description:
    'Design your own iron safe, almirah, file cabinet, staff lockers or office table: choose the size, drag drawers, lockers and locks where you want them, and send the drawing to us on WhatsApp.',
  alternates: { canonical: '/design' },
};

export default async function DesignPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <DesignBuilder
      contact={{
        whatsappNumber: siteConfig.whatsappNumber,
        whatsappDisplay: siteConfig.whatsappDisplay,
        phoneDisplay: siteConfig.phoneDisplay,
      }}
    />
  );
}
