import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { NextIntlClientProvider } from 'next-intl';
import { routing } from '@/i18n/routing';
import { fontInter, fontBarlow, fontUrdu, fontArabicFallback } from '@/lib/fonts';
import '@/app/globals.css';
import { Header } from '@/components/site/Header';
import { Footer } from '@/components/site/Footer';
import { StickyActionBar } from '@/components/site/StickyActionBar';
import { getLocalBusinessJsonLd } from '@/lib/seo';
import { getSiteSettings } from '@/lib/settings';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const metadata: Metadata = {
  title: 'Pakistan Iron Safe Works | Heavy-Duty Safes, Fireproof Almirahs & Lockers in Karachi',
  description:
    'Karachi manufacturer and shop of heavy-duty iron safes, fire-resistant almirahs, staff lockers and steel office furniture in Aram Bagh, Karachi. Made to your size.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://pakistanironsafeworks.com'),
  icons: {
    icon: '/brand/favicon.svg',
    apple: '/brand/icon.svg',
  },
  openGraph: {
    title: 'Pakistan Iron Safe Works | Karachi Safe Manufacturer & Shop',
    description: 'Securing What Matters Most. Built to your exact measure in Karachi.',
    url: 'https://pakistanironsafeworks.com',
    siteName: 'Pakistan Iron Safe Works',
    images: [
      {
        url: '/brand/og-default.svg',
        width: 1200,
        height: 630,
        alt: 'Pakistan Iron Safe Works Karachi',
      },
    ],
    locale: 'en_PK',
    type: 'website',
  },
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();
  const dir = locale === 'ur' ? 'rtl' : 'ltr';

  const localBusinessJsonLd = getLocalBusinessJsonLd();
  const siteSettings = await getSiteSettings();

  return (
    <html
      lang={locale}
      dir={dir}
      className={`${fontInter.variable} ${fontBarlow.variable} ${fontUrdu.variable} ${fontArabicFallback.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-paper text-steel-900 antialiased selection:bg-brass-500 selection:text-white">
        <NextIntlClientProvider locale={locale} messages={messages}>
          <Header logoSrc={siteSettings.logo} />
          <main className="flex-1 pt-14 sm:pt-[72px] pb-[calc(4.5rem+env(safe-area-inset-bottom))] md:pb-0">
            {children}
          </main>
          <Footer logoSrc={siteSettings.logo} />
          <StickyActionBar />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
