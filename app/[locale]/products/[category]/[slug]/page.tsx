import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { getProducts, getProduct, getCategory, getRelatedProducts } from '@/lib/products';
import { routing } from '@/i18n/routing';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { ProductCard } from '@/components/site/ProductCard';
import { Link } from '@/i18n/routing';
import { getProductWhatsAppUrl } from '@/lib/whatsapp';
import { getProductJsonLd } from '@/lib/seo';
import siteConfig from '@/content/site.json';
import {
  MessageSquare,
  Phone,
  FileText,
  ShieldCheck,
  Ruler,
  Check,
  ArrowRight,
} from 'lucide-react';

export async function generateStaticParams() {
  const products = await getProducts();
  const params: Array<{ locale: string; category: string; slug: string }> = [];

  for (const locale of routing.locales) {
    for (const prod of products) {
      params.push({
        locale,
        category: prod.category,
        slug: prod.slug,
      });
    }
  }

  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; category: string; slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug);

  if (!product) return {};

  return {
    title: `${product.name} | Pakistan Iron Safe Works, Karachi`,
    description: product.short,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ locale: string; category: string; slug: string }>;
}) {
  const { locale, category: categorySlug, slug } = await params;
  setRequestLocale(locale);

  const product = await getProduct(slug);
  const category = await getCategory(categorySlug);

  if (!product || !category) {
    notFound();
  }

  const isUrdu = locale === 'ur';
  const name = isUrdu && product.name_ur ? product.name_ur : product.name;
  const shortDesc = isUrdu && product.short_ur ? product.short_ur : product.short;
  const fullDesc = isUrdu && product.description_ur ? product.description_ur : product.description;
  const features = isUrdu && product.features_ur ? product.features_ur : product.features;
  const catName = isUrdu && category.name_ur ? category.name_ur : category.name;

  const imageSrc = product.images[0]?.src || '/placeholders/safe-placeholder.svg';
  const imageAlt = product.images[0]?.alt || product.name;

  const relatedProducts = await getRelatedProducts(product.slug, product.category, 3);
  const productJsonLd = getProductJsonLd(product, locale);

  const currentUrl = `https://pakistanironsafeworks.com/products/${product.category}/${product.slug}`;
  const whatsappUrl = getProductWhatsAppUrl(name, currentUrl);

  return (
    <div className="py-8 sm:py-12 max-w-container mx-auto px-4 sm:px-6 w-full">
      {/* Structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />

      <Breadcrumbs
        items={[
          { label: 'Products', href: '/products' },
          { label: catName, href: `/products/${category.slug}` },
          { label: name },
        ]}
      />

      {/* Main Product Layout (2 columns) */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Column: Image Gallery (6 cols) */}
        <div className="lg:col-span-6 space-y-4">
          <div className="relative aspect-[4/3] rounded-lg overflow-hidden border-2 border-steel-200 shadow-card bg-steel-50">
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            {product.customSize && (
              <div className="absolute top-3 start-3 bg-white/95 backdrop-blur-sm text-steel-900 border border-steel-200 px-2.5 py-1 rounded text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-subtle">
                <ShieldCheck className="w-3.5 h-3.5 text-brass-600" aria-hidden="true" />
                <span>Custom Size Available</span>
              </div>
            )}
          </div>

          <div className="bg-steel-100 p-4 rounded-md border border-steel-200 text-xs text-steel-700 flex items-center justify-between">
            <span className="font-semibold">Need custom dimensions or specific gauge?</span>
            <Link
              href="/custom-safes"
              className="font-bold text-signal-600 hover:text-signal-700 underline"
            >
              Open Size Customizer →
            </Link>
          </div>
        </div>

        {/* Right Column: Information & CTA Stack (6 cols) */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-brass-600 block mb-1">
              {catName}
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-steel-900 tracking-tight">
              {name}
            </h1>
            <p className="mt-3 text-base text-steel-600 leading-relaxed">
              {shortDesc}
            </p>
          </div>

          {/* Price Note & Reassurance */}
          <div className="p-4 rounded-lg bg-steel-100 border border-steel-200 flex items-center justify-between">
            <div>
              <span className="text-xs text-steel-600 uppercase font-bold tracking-wider block">
                Estimated Price
              </span>
              <span className="text-xl sm:text-2xl font-display font-extrabold text-signal-700">
                {product.priceNote}
              </span>
            </div>
            <span className="text-xs text-steel-600 text-end">
              Varies by dimensions<br />and locking mechanism
            </span>
          </div>

          {/* CTA Stack */}
          <div className="space-y-3 pt-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded bg-whatsapp text-white font-bold text-base shadow hover:opacity-95 transition-opacity"
            >
              <MessageSquare className="w-5 h-5" />
              <span>Ask Price on WhatsApp</span>
            </a>

            <div className="grid grid-cols-2 gap-3">
              <Link
                href={`/quote?need=${product.category}`}
                className="flex items-center justify-center gap-1.5 px-4 py-3 rounded bg-signal-600 hover:bg-signal-700 text-white font-semibold text-xs sm:text-sm shadow transition-colors"
              >
                <FileText className="w-4 h-4" />
                <span>Request Written Quote</span>
              </Link>

              <a
                href={`tel:${siteConfig.phoneTel}`}
                className="flex items-center justify-center gap-1.5 px-4 py-3 rounded bg-steel-900 hover:bg-steel-800 text-white font-semibold text-xs sm:text-sm border border-steel-800 transition-colors"
              >
                <Phone className="w-4 h-4 text-brass-300" />
                <span>Call Workshop</span>
              </a>
            </div>
          </div>

          {/* Key Features Bullets */}
          {features && features.length > 0 && (
            <div className="pt-4 border-t border-steel-200">
              <h2 className="text-sm font-bold uppercase tracking-wider text-steel-800 mb-3 font-display">
                Key Features
              </h2>
              <ul className="space-y-2">
                {features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-steel-700">
                    <Check className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Specifications Table */}
          {product.specs && Object.keys(product.specs).length > 0 && (
            <div className="pt-4 border-t border-steel-200">
              <h2 className="text-sm font-bold uppercase tracking-wider text-steel-800 mb-3 font-display">
                Technical Specifications
              </h2>
              <div className="rounded border border-steel-200 overflow-hidden text-xs sm:text-sm">
                <table className="w-full divide-y divide-steel-200">
                  <tbody className="divide-y divide-steel-200 bg-white">
                    {Object.entries(product.specs).map(([key, val]) => {
                      if (!val) return null;
                      return (
                        <tr key={key} className="hover:bg-steel-50">
                          <td className="px-4 py-2.5 font-semibold text-steel-800 w-1/2 bg-steel-50/60">
                            {key}
                          </td>
                          <td className="px-4 py-2.5 text-steel-600 w-1/2">
                            {val}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Detailed Description */}
          {fullDesc && (
            <div className="pt-4 border-t border-steel-200">
              <h2 className="text-sm font-bold uppercase tracking-wider text-steel-800 mb-2 font-display">
                Overview
              </h2>
              <p className="text-sm text-steel-600 leading-relaxed">
                {fullDesc}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <div className="mt-16 sm:mt-24 pt-12 border-t border-steel-200">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-steel-900">
              Related Products in {catName}
            </h2>
            <Link
              href={`/products/${category.slug}`}
              className="text-xs sm:text-sm font-bold text-signal-600 hover:text-signal-700 inline-flex items-center gap-1"
            >
              <span>View Category</span>
              <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
