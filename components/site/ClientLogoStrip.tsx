import React from 'react';
import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import type { ClientLogo } from '@/lib/clients';

/**
 * "Trusted by" strip of client logos under the home page hero.
 * Logos are managed in /studio → Client logos. Renders nothing when there are none.
 * Static (no auto-scrolling carousel, per the design spec); wraps on small screens.
 */
export async function ClientLogoStrip({ logos, locale }: { logos: ClientLogo[]; locale: string }) {
  if (logos.length === 0) return null;

  const t = await getTranslations({ locale, namespace: 'home' });

  return (
    <section aria-labelledby="clients-heading" className="mb-10 sm:mb-14 max-w-container mx-auto px-4 sm:px-6 w-full">
      <h2
        id="clients-heading"
        className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-steel-600 mb-6"
      >
        <span className="text-brass-600">{t('clientsEyebrow')}</span>
        <span aria-hidden="true"> · </span>
        <span>{t('clientsTitle')}</span>
      </h2>

      <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-6 sm:gap-x-12">
        {logos.map((logo) => {
          const img = (
            <Image
              src={logo.src}
              alt={logo.name}
              width={logo.width}
              height={logo.height}
              sizes="160px"
              // Sanity serves SVGs as-is; the Next image optimiser does not process SVG.
              unoptimized={logo.src.endsWith('.svg')}
              className="h-9 sm:h-11 w-auto max-w-[120px] sm:max-w-[160px] object-contain grayscale opacity-70 transition duration-200 hover:grayscale-0 hover:opacity-100 motion-reduce:transition-none"
            />
          );

          return (
            <li key={logo.id} className="flex items-center">
              {logo.url ? (
                <a
                  href={logo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center rounded focus-visible:outline-2"
                >
                  {img}
                </a>
              ) : (
                img
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
