'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface ProductGalleryProps {
  images: { src: string; alt: string }[];
  /** Badge shown over the top corner of the photo. */
  children?: React.ReactNode;
}

/**
 * Product photos as a swipeable slider (native scroll-snap, so touch works without a library).
 * Arrows, counter and thumbnails appear only when there is more than one photo.
 */
export function ProductGallery({ images, children }: ProductGalleryProps) {
  const t = useTranslations('products');
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const many = images.length > 1;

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

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (!many || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight')) return;
    e.preventDefault();
    goTo(index + (e.key === 'ArrowRight' ? 1 : -1));
  };

  const arrow =
    'absolute top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-steel-200 bg-white/95 text-steel-900 shadow-subtle hover:bg-white';

  return (
    <div role="group" aria-label={t('photosLabel')} className="space-y-3">
      <div className="relative aspect-[4/3] rounded-lg overflow-hidden border-2 border-steel-200 shadow-card bg-steel-50">
        <div
          ref={track}
          onScroll={onScroll}
          onKeyDown={onKeyDown}
          tabIndex={many ? 0 : undefined}
          className="flex h-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {images.map((img, i) => (
            <div key={`${img.src}-${i}`} className="relative h-full w-full flex-none snap-center snap-always">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                priority={i === 0}
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          ))}
        </div>

        {children}

        {many && (
          <>
            <button type="button" onClick={() => goTo(index - 1)} aria-label={t('previousPhoto')} className={`${arrow} left-3`}>
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button type="button" onClick={() => goTo(index + 1)} aria-label={t('nextPhoto')} className={`${arrow} right-3`}>
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
            <span
              aria-live="polite"
              className="absolute bottom-3 right-3 rounded bg-steel-900/85 px-2 py-1 text-xs font-bold text-white"
            >
              {index + 1} / {images.length}
            </span>
          </>
        )}
      </div>

      {many && (
        <div className="flex gap-2 overflow-x-auto p-1">
          {images.map((img, i) => (
            <button
              key={`${img.src}-${i}`}
              type="button"
              onClick={() => goTo(i)}
              aria-label={t('showPhoto', { number: i + 1 })}
              aria-current={i === index}
              className={`relative h-16 w-20 flex-none overflow-hidden rounded border-2 ${
                i === index ? 'border-steel-900' : 'border-steel-200 hover:border-steel-400'
              }`}
            >
              <Image src={img.src} alt="" fill className="object-cover" sizes="80px" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
