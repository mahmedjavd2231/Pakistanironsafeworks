import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { getCategories, getCategory, getProductsByCategory } from '@/lib/products';
import { routing } from '@/i18n/routing';
import { SectionHeading } from '@/components/site/SectionHeading';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { ProductCard } from '@/components/site/ProductCard';
import { Link } from '@/i18n/routing';
import { ArrowLeft, MessageSquare } from 'lucide-react';
import { getWhatsAppUrl } from '@/lib/whatsapp';

export async function generateStaticParams() {
  const categories = await getCategories();
  const params: Array<{ locale: string; category: string }> = [];

  for (const locale of routing.locales) {
    for (const cat of categories) {
      params.push({ locale, category: cat.slug });
    }
  }

  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; category: string }>;
}): Promise<Metadata> {
  const { category: categorySlug } = await params;
  const category = await getCategory(categorySlug);

  if (!category) return {};

  return {
    title: `${category.name} in Karachi | Pakistan Iron Safe Works`,
    description: category.intro,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ locale: string; category: string }>;
}) {
  const { locale, category: categorySlug } = await params;
  setRequestLocale(locale);

  const category = await getCategory(categorySlug);
  if (!category) {
    notFound();
  }

  const isUrdu = locale === 'ur';
  const name = isUrdu && category.name_ur ? category.name_ur : category.name;
  const intro = isUrdu && category.intro_ur ? category.intro_ur : category.intro;

  const products = await getProductsByCategory(categorySlug);

  return (
    <div className="py-8 sm:py-12 max-w-container mx-auto px-4 sm:px-6 w-full">
      <Breadcrumbs
        items={[
          { label: 'Products', href: '/products' },
          { label: name },
        ]}
      />

      <div className="my-6">
        <Link
          href="/products"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-steel-600 hover:text-steel-900 mb-4 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180" />
          <span>Back to All Categories</span>
        </Link>

        <SectionHeading
          as="h1"
          eyebrow="PRODUCT CATEGORY"
          title={name}
          lede={intro}
        />
      </div>

      {products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} headingLevel="h2" />
          ))}
        </div>
      ) : (
        <div className="bg-white border border-steel-200 rounded-lg p-10 text-center shadow-card space-y-4">
          <p className="text-steel-600">
            Products in this category are built to order. Contact our workshop with your dimensions.
          </p>
          <a
            href={getWhatsAppUrl(`Assalam o Alaikum, I would like to inquire about ${name}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded bg-whatsapp text-white font-semibold text-xs shadow hover:opacity-95"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Consult Workshop on WhatsApp</span>
          </a>
        </div>
      )}
    </div>
  );
}
