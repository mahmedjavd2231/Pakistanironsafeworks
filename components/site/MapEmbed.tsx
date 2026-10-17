'use client';

import React, { useState } from 'react';
import { MapPin, Navigation, ExternalLink } from 'lucide-react';
import siteConfig from '@/content/site.json';

export function MapEmbed() {
  const [isLoaded, setIsLoaded] = useState(false);
  const directionsUrl =
    'https://www.google.com/maps/search/?api=1&query=Pakistan+Iron+Safe+Works+Aram+Bagh+Karachi';

  const embedUrl =
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL ||
    'https://maps.google.com/maps?q=Pakistan%20Iron%20Safe%20Works,%20Furniture%20Market,%20Panjrapur%20Road,%20Arambagh%20Road,%20Karachi&t=&z=16&ie=UTF8&iwloc=&output=embed';

  return (
    <div className="relative w-full rounded-lg overflow-hidden border border-steel-200 bg-steel-950 aspect-[16/10] sm:aspect-[16/9] shadow-card">
      {!isLoaded ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-brushed-steel">
          <div className="w-12 h-12 rounded-full bg-steel-900 border border-brass-500/40 flex items-center justify-center mb-3 text-brass-300">
            <MapPin className="w-6 h-6" />
          </div>

          <h4 className="text-white font-display text-lg font-bold">
            Pakistan Iron Safe Works
          </h4>

          <p className="text-xs text-steel-300 mt-1 mb-4 max-w-xs">
            {siteConfig.address.line1}, {siteConfig.address.line2}, {siteConfig.address.city}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => setIsLoaded(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-signal-600 hover:bg-signal-700 text-white text-xs font-semibold shadow transition-colors"
            >
              <Navigation className="w-3.5 h-3.5" />
              <span>Load Interactive Map</span>
            </button>

            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-steel-800 hover:bg-steel-700 text-steel-100 text-xs font-semibold border border-steel-700 transition-colors"
            >
              <span>Get Directions</span>
              <ExternalLink className="w-3 h-3 text-brass-300" />
            </a>
          </div>
        </div>
      ) : (
        <iframe
          src={embedUrl}
          className="w-full h-full border-0"
          loading="lazy"
          allowFullScreen
          title="Pakistan Iron Safe Works Aram Bagh Karachi Location Map"
        />
      )}
    </div>
  );
}
