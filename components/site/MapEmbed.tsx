'use client';

import React, { useState } from 'react';
import { MapPin, Navigation, ExternalLink } from 'lucide-react';
import { useTranslations } from 'next-intl';
import siteConfig from '@/content/site.json';

export function MapEmbed() {
  const t = useTranslations('map');
  const [isLoaded, setIsLoaded] = useState(false);
  const directionsUrl =
    'https://www.google.com/maps/search/?api=1&query=Pakistan+Iron+Safe+Works+Aram+Bagh+Karachi';

  const embedUrl =
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL ||
    'https://maps.google.com/maps?q=Pakistan%20Iron%20Safe%20Works,%20Panjrapur%20Road,%20Aram%20Bagh%20(Furniture%20Market),%20Karachi,%20Pakistan&t=&z=16&ie=UTF8&iwloc=&output=embed';

  return (
    <div className="relative w-full rounded-lg overflow-hidden border border-steel-200 bg-steel-50 aspect-[16/10] sm:aspect-[16/9] shadow-card">
      {!isLoaded ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-map-light">
          <div className="w-12 h-12 rounded-full bg-white border border-brass-500/50 shadow-subtle flex items-center justify-center mb-3 text-brass-600" aria-hidden="true">
            <MapPin className="w-6 h-6" />
          </div>

          <p className="text-steel-900 font-display text-lg font-bold">
            Pakistan Iron Safe Works
          </p>

          <p className="text-xs sm:text-sm text-steel-700 mt-1 mb-4 max-w-xs">
            {siteConfig.address.line1}, {siteConfig.address.line2}, {siteConfig.address.city}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setIsLoaded(true)}
              className="inline-flex min-h-11 items-center gap-1.5 px-4 py-2 rounded bg-steel-900 hover:bg-steel-800 text-white text-sm font-semibold shadow transition-colors"
            >
              <Navigation className="w-4 h-4" aria-hidden="true" />
              <span>{t('load')}</span>
            </button>

            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 px-4 py-2 rounded bg-white hover:bg-steel-50 text-steel-900 text-sm font-semibold border border-steel-300 transition-colors"
            >
              <span>{t('directions')}</span>
              <ExternalLink className="w-3.5 h-3.5 text-steel-600" aria-hidden="true" />
            </a>
          </div>
        </div>
      ) : (
        <iframe
          src={embedUrl}
          className="w-full h-full border-0"
          loading="lazy"
          allowFullScreen
          title={t('iframeTitle')}
        />
      )}
    </div>
  );
}
