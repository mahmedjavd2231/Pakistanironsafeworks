'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { Link } from '@/i18n/routing';
import { useTranslations } from 'next-intl';
import type { Product } from '@/lib/schema';
import { MessageSquare, ArrowRight, ShieldCheck, ChevronLeft, ChevronRight } from 'lucide-react';
import { getProductWhatsAppUrl } from '@/lib/whatsapp';

interface ProductCardProps {
  product: Product;
  /** Heading level for the product name: h2 when the cards sit directly under the page's h1. */
  headingLevel?: 'h2' | 'h3';
}

export function ProductCard({ product, headingLevel: Heading = 'h3' }: ProductCardProps) {
  const t = useTranslations('products');

  const name = product.name;
  const shortDesc = product.short;
  const images = product.images.length
    ? product.images
    : [{ src: '/placeholders/safe-placeholder.svg', alt: product.name }];
  const many = images.length > 1;
  const href = `/products/${product.category}/${product.slug}`;

  // Swipeable photos (native scroll-snap). Arrows show only when the photo is hovered.
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const goTo = (i: number) => {
    const el = track.current;
    if (!el) return;
    const next = (i + images.length) % images.length;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollTo({ left: next * el.clientWidth, behavior: still ? 'auto' : 'smooth' });
  };
  const onScroll = () => {
    const el = track.current;
    if (el && el.clientWidth) setIndex(Math.round(el.scrollLeft / el.clientWidth));
  };

  return (
    <div className="group relative bg-white border border-steel-100 rounded-md shadow-card overflow-hidden transition-all duration-300 hover:shadow-elevated hover:border-steel-300 flex flex-col justify-between">
      {/* Decorative Rivet Dots at Corners (Visible on Card) */}
      <span aria-hidden="true" className="rivet-dot absolute top-2.5 left-2.5 z-10 opacity-40 group-hover:opacity-80 transition-opacity" />
      <span aria-hidden="true" className="rivet-dot absolute top-2.5 right-2.5 z-10 opacity-40 group-hover:opacity-80 transition-opacity" />

      <div>
        {/* Product Image Frame (4:3): swipe between photos; arrows appear on hover */}
        <div className="group/photo relative aspect-[4/3] w-full bg-steel-50 overflow-hidden border-b border-steel-100">
          <div
            ref={track}
            onScroll={onScroll}
            className="flex h-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {images.map((img, i) => (
              <Link
                key={`${img.src}-${i}`}
                href={href}
                // Same destination as the product name link below: hide these duplicates from keyboard/screen readers.
                tabIndex={-1}
                aria-hidden="true"
                className="relative h-full w-full flex-none snap-center snap-always"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  priority={i === 0}
                  className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </Link>
            ))}
          </div>

          {many && (
            <>
              <button
                type="button"
                onClick={() => goTo(index - 1)}
                aria-label={t('previousPhoto')}
                className="absolute left-2 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-steel-200 bg-white/95 text-steel-900 shadow-subtle opacity-0 transition-opacity group-hover/photo:opacity-100 focus-visible:opacity-100"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => goTo(index + 1)}
                aria-label={t('nextPhoto')}
                className="absolute right-2 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-steel-200 bg-white/95 text-steel-900 shadow-subtle opacity-0 transition-opacity group-hover/photo:opacity-100 focus-visible:opacity-100"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </>
          )}

          {/* Badges / Chips */}
          <div className="pointer-events-none absolute bottom-2.5 left-2.5 right-2.5 flex flex-wrap gap-1.5 z-10">
            {product.customSize && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-semibold uppercase tracking-wider bg-white/95 text-steel-900 backdrop-blur-sm border border-steel-200 shadow-subtle">
                <ShieldCheck className="w-3 h-3 text-brass-600" />
                <span>{t('customSizeBadge')}</span>
              </span>
            )}
          </div>
        </div>

        {/* Card Content */}
        <div className="p-4 sm:p-5">
          <span className="text-[11px] font-bold uppercase tracking-wider text-brass-600 block mb-1">
            {product.category.replace('-', ' ')}
          </span>

          <Heading className="text-lg sm:text-xl font-display font-bold text-steel-900 line-clamp-1">
            <Link
              href={`/products/${product.category}/${product.slug}`}
              className="hover:text-steel-700 hover:underline underline-offset-4 decoration-brass-500 rounded focus-visible:outline-2"
            >
              {name}
            </Link>
          </Heading>

          <p className="mt-1.5 text-xs sm:text-sm text-steel-600 line-clamp-2 leading-relaxed">
            {shortDesc}
          </p>

          {/* Tag Badges */}
          {product.tags && product.tags.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1">
              {product.tags.slice(0, 2).map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 rounded text-[11px] bg-steel-100 text-steel-800 font-medium capitalize"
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
          className="inline-flex min-h-11 items-center justify-center gap-1 px-3 py-2 rounded text-xs sm:text-sm font-semibold bg-steel-100 hover:bg-steel-200 text-steel-900 transition-colors"
        >
          <span>{t('viewDetails')}</span>
          <ArrowRight className="w-3.5 h-3.5 ms-0.5" aria-hidden="true" />
        </Link>

        <a
          href={getProductWhatsAppUrl(name)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center justify-center gap-1.5 px-3 py-2 rounded text-xs sm:text-sm font-semibold bg-whatsapp hover:opacity-95 text-white transition-opacity shadow-sm"
        >
          <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
