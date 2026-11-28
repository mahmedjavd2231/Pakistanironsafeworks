import React from 'react';
import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { SectionHeading } from '@/components/site/SectionHeading';
import { GalleryView } from '@/components/site/GalleryView';
import { getGallery } from '@/lib/products';

export const metadata: Metadata = {
  title: 'Workshop & Product Gallery | Pakistan Iron Safe Works Karachi',
  description:
    'Browse photos of heavy-duty iron safes, fire-resistant almirahs, staff lockers and workshop manufacturing at Pakistan Iron Safe Works in Aram Bagh, Karachi.',
};

export default async function GalleryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const isUrdu = locale === 'ur';
  const galleryData = await getGallery();

  return (
    <div className="py-8 sm:py-16 max-w-container mx-auto px-4 sm:px-6 w-full space-y-10">
      <Breadcrumbs items={[{ label: isUrdu ? 'تصاویر' : 'Gallery' }]} />

      <div>
        <SectionHeading
          as="h1"
          eyebrow="GENUINE WORKSHOP PRODUCTION"
          title={isUrdu ? 'ورکشاپ اور شو روم گیلری' : 'Workshop & Showroom Gallery'}
          lede={
            isUrdu
              ? 'ہمارے شو روم اور ورکشاپ میں تیار کردہ اصلی پروڈکٹس اور فکسنگ کی تصاویر۔'
              : 'Explore genuine photographs of our safes, fireproof almirahs, commercial lockers and metal fabrication in Karachi.'
          }
        />
      </div>

      <GalleryView items={galleryData} />
    </div>
  );
}
