'use client';

import React from 'react';
import Image from 'next/image';
import { Link } from '@/i18n/routing';
import { useTranslations, useLocale } from 'next-intl';
import type { Product } from '@/lib/schema';
import { MessageSquare, ArrowRight, ShieldCheck } from 'lucide-react';
import { getProductWhatsAppUrl } from '@/lib/whatsapp';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const t = useTranslations('products');
  const locale = useLocale();
  const isUrdu = locale === 'ur';

  const name = isUrdu && product.name_ur ? product.name_ur : product.name;
  const shortDesc = isUrdu && product.short_ur ? product.short_ur : product.short;
  const imageSrc = product.images[0]?.src || '/placeholders/safe-placeholder.svg';
  const imageAlt = product.images[0]?.alt || product.name;

  return (
    <div className="group relative bg-white border border-steel-100 rounded-md shadow-card overflow-hidden transition-all duration-300 hover:shadow-elevated hover:border-steel-300 flex flex-col justify-between">
      {/* Decorative Rivet Dots at Corners (Visible on Card) */}
      <span className="rivet-dot absolute top-2.5 left-2.5 z-10 opacity-40 group-hover:opacity-80 transition-opacity" />
      <span className="rivet-dot absolute top-2.5 right-2.5 z-10 opacity-40 group-hover:opacity-80 transition-opacity" />

      <div>
        {/* Product Image Frame (4:3) */}
        <Link
          href={`/products/${product.category}/${product.slug}`}
          className="block relative aspect-[4/3] w-full bg-steel-950 overflow-hidden"
        >
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />

          {/* Badges / Chips */}
          <div className="absolute bottom-2.5 left-2.5 right-2.5 flex flex-wrap gap-1.5 z-10">
            {product.customSize && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider bg-steel-900/90 text-brass-300 backdrop-blur-sm border border-steel-700/60">
                <ShieldCheck className="w-3 h-3 text-brass-300" />
                <span>{t('customSizeBadge')}</span>
              </span>
            )}
          </div>
        </Link>

        {/* Card Content */}
        <div className="p-4 sm:p-5">
          <span className="text-[11px] font-bold uppercase tracking-wider text-brass-600 block mb-1">
            {product.category.replace('-', ' ')}
          </span>

          <h3 className="text-lg sm:text-xl font-display font-bold text-steel-900 group-hover:text-signal-700 transition-colors line-clamp-1">
            <Link href={`/products/${product.category}/${product.slug}`}>
              {name}
            </Link>
          </h3>

          <p className="mt-1.5 text-xs sm:text-sm text-steel-600 line-clamp-2 leading-relaxed">
            {shortDesc}
          </p>

          {/* Tag Badges */}
          {product.tags && product.tags.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1">
              {product.tags.slice(0, 2).map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 rounded text-[10px] bg-steel-100 text-steel-800 font-medium capitalize"
                >
                  {tag.replace('-', ' ')}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Card Action Buttons */}
      <div className="p-4 sm:p-5 pt-0 grid grid-cols-2 gap-2 border-t border-steel-100/80 mt-2">
        <Link
          href={`/products/${product.category}/${product.slug}`}
          className="inline-flex items-center justify-center gap-1 px-3 py-2.5 rounded text-xs font-semibold bg-steel-100 hover:bg-steel-200 text-steel-900 transition-colors"
        >
          <span>{t('viewDetails')}</span>
          <ArrowRight className="w-3 h-3 ms-0.5" />
        </Link>

        <a
          href={getProductWhatsAppUrl(name)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded text-xs font-semibold bg-whatsapp hover:opacity-95 text-white transition-opacity shadow-sm"
        >
          <MessageSquare className="w-3 h-3" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
