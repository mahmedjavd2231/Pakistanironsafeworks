import React from 'react';
import type { Metadata } from 'next';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { getProducts, getCategories } from '@/lib/products';
import { ProductCatalogue } from '@/components/site/ProductCatalogue';
import { SectionHeading } from '@/components/site/SectionHeading';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';

export const metadata: Metadata = {
  title: 'Our Products | Safes, Fireproof Almirahs & Steel Lockers | Pakistan Iron Safe Works',
  description:
    'Browse our catalogue of heavy-duty iron safes, burglary-resistant vaults, fireproof almirahs, staff lockers and steel office furniture in Karachi.',
};

export default async function ProductsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('products');
  const products = await getProducts();
  const categories = await getCategories();

  return (
    <div className="py-8 sm:py-12 max-w-container mx-auto px-4 sm:px-6 w-full">
      <Breadcrumbs items={[{ label: t('title') }]} />

      <div className="my-6">
        <SectionHeading
          as="h1"
          eyebrow="MADE IN KARACHI"
          title={t('title')}
          lede={t('intro')}
        />
      </div>

      <ProductCatalogue products={products} categories={categories} />
    </div>
  );
}
