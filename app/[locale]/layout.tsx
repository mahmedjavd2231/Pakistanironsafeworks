import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { NextIntlClientProvider } from 'next-intl';
import { routing } from '@/i18n/routing';
import { fontVariables } from '@/lib/fonts';
import '@/app/globals.css';
import { Header } from '@/components/site/Header';
import { Footer } from '@/components/site/Footer';
import { StickyActionBar } from '@/components/site/StickyActionBar';
import { getLocalBusinessJsonLd } from '@/lib/seo';
import { getSiteSettings } from '@/lib/settings';
import { getBrandKit } from '@/lib/theme/server';
import { themeToCss, themeToDataAttributes } from '@/lib/theme/resolve';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

const BASE_METADATA: Metadata = {
  title: 'Pakistan Iron Safe Works | Heavy-Duty Safes, Fireproof Almirahs & Lockers in Karachi',
  description:
    'Karachi manufacturer and shop of heavy-duty iron safes, fire-resistant almirahs, staff lockers and steel office furniture in Aram Bagh, Karachi. Made to your size.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://pakistanironsafeworks.com'),
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/brand/pisw-logo.png', type: 'image/png', sizes: '512x512' },
    ],
    apple: '/brand/apple-touch-icon.png',
  },
  openGraph: {
    title: 'Pakistan Iron Safe Works | Karachi Safe Manufacturer & Shop',
    description: 'Securing What Matters Most. Built to your exact measure in Karachi.',
    url: 'https://pakistanironsafeworks.com',
    siteName: 'Pakistan Iron Safe Works',
    images: [
      {
        url: '/brand/pisw-logo.png',
        width: 512,
        height: 512,
        alt: 'Pakistan Iron Safe Works Karachi',
      },
    ],
    locale: 'en_PK',
    type: 'website',
  },
};

/** Favicon and social-share picture can be replaced in the admin Designer page. */
export async function generateMetadata(): Promise<Metadata> {
  const brand = await getBrandKit();
  if (!brand.favicon && !brand.shareImage) return BASE_METADATA;
  return {
    ...BASE_METADATA,
    icons: brand.favicon ? { icon: brand.favicon, apple: brand.favicon } : BASE_METADATA.icons,
    openGraph: brand.shareImage
      ? {
          ...BASE_METADATA.openGraph,
          images: [{ url: brand.shareImage, width: 1200, height: 630, alt: 'Pakistan Iron Safe Works Karachi' }],
        }
      : BASE_METADATA.openGraph,
  };
}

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
  const tCommon = await getTranslations('common');

  const localBusinessJsonLd = getLocalBusinessJsonLd();
  const [siteSettings, brand] = await Promise.all([getSiteSettings(), getBrandKit()]);
  const logoSrc = brand.logo || siteSettings.logo;
  const themeAttributes = brand.theme ? themeToDataAttributes(brand.theme) : {};

  return (
    <html
      lang={locale}
      className={fontVariables}
      {...themeAttributes}
    >
      <head>
        {brand.theme && (
          // Colours, fonts and shape chosen in the admin Designer page (overrides app/globals.css defaults).
          <style id="brand-theme" dangerouslySetInnerHTML={{ __html: themeToCss(brand.theme) }} />
        )}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-paper text-steel-900 antialiased selection:bg-brass-500 selection:text-white">
        <NextIntlClientProvider locale={locale} messages={messages}>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:start-2 focus:z-[60] focus:px-4 focus:py-3 focus:rounded focus:bg-steel-900 focus:text-white focus:font-semibold"
          >
            {tCommon('skipToContent')}
          </a>
          <Header logoSrc={logoSrc} />
          <main id="main-content" tabIndex={-1} className="focus:outline-none flex-1 pt-14 sm:pt-[72px] pb-[calc(4.5rem+env(safe-area-inset-bottom))] lg:pb-0">
            {children}
          </main>
          <Footer logoSrc={logoSrc} />
          <StickyActionBar />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
