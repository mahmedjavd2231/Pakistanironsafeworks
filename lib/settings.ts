import { cache } from 'react';
import { isSanityConfigured } from './sanity/config';
import { sanityFetch } from './sanity/fetch';
import { SETTINGS_QUERY } from './sanity/queries';

export interface SiteSettings {
  /** Small logo/icon shown in the header and footer. */
  logo: string;
  /** Main picture on the home page and About page. */
  heroImage: string;
}

const FALLBACK: SiteSettings = {
  logo: '/brand/pisw-logo.png',
  heroImage: '/placeholders/hero-placeholder.svg',
};

async function loadSiteSettings(): Promise<SiteSettings> {
  if (!isSanityConfigured()) return FALLBACK;

  try {
    const raw = await sanityFetch<{ logo?: string | null; heroImage?: string | null } | null>(
      SETTINGS_QUERY
    );
    return {
      logo: raw?.logo || FALLBACK.logo,
      heroImage: raw?.heroImage || FALLBACK.heroImage,
    };
  } catch (error) {
    console.error('[sanity] settings failed, using defaults:', error);
    return FALLBACK;
  }
}

export const getSiteSettings = cache(loadSiteSettings);
