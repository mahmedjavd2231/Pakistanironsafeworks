import { cache } from 'react';
import { isSanityConfigured } from '@/lib/sanity/config';
import { sanityFetch } from '@/lib/sanity/fetch';
import { BRAND_KIT_QUERY } from '@/lib/sanity/queries';
import { resolveTheme, type BrandKitInput, type ResolvedTheme } from './resolve';

export interface BrandKit {
  /** null = nothing saved in the Designer yet; the built-in design in app/globals.css is used. */
  theme: ResolvedTheme | null;
  logo: string | null;
  favicon: string | null;
  shareImage: string | null;
}

const EMPTY: BrandKit = { theme: null, logo: null, favicon: null, shareImage: null };

type BrandKitDoc = BrandKitInput & {
  logo?: string | null;
  favicon?: string | null;
  shareImage?: string | null;
};

async function loadBrandKit(revalidate?: number): Promise<BrandKit> {
  if (!isSanityConfigured()) return EMPTY;
  try {
    const doc = await sanityFetch<BrandKitDoc | null>(BRAND_KIT_QUERY, { revalidate });
    if (!doc) return EMPTY;
    return {
      theme: resolveTheme(doc),
      logo: doc.logo || null,
      favicon: doc.favicon || null,
      shareImage: doc.shareImage || null,
    };
  } catch (error) {
    console.error('[sanity] brand kit failed, using built-in design:', error);
    return EMPTY;
  }
}

/** Published "Designer" settings from the admin panel (cached per request). */
export const getBrandKit = cache(() => loadBrandKit());

/** Uncached read, used by /theme.css so a Designer change reaches every page within seconds. */
export const getBrandKitFresh = () => loadBrandKit(0);
