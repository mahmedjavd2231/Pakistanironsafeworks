import { cache } from 'react';
import { isSanityConfigured } from './sanity/config';
import { sanityFetch } from './sanity/fetch';
import { ABOUT_QUERY } from './sanity/queries';

export interface AboutPhoto {
  src: string;
  caption?: string;
}

/** Photos and owner-supplied text for the About page. Empty values hide their section. */
export interface AboutContent {
  heroPhoto?: string;
  heroAlt?: string;
  establishedYear?: number;
  workshopPhotos: AboutPhoto[];
  ownerQuote?: string;
  ownerName?: string;
  ownerRole?: string;
  ownerPhoto?: string;
}

interface RawAbout {
  heroPhoto?: string | null;
  heroAlt?: string | null;
  establishedYear?: number | null;
  workshopPhotos?: { src?: string | null; caption?: string | null }[] | null;
  ownerQuote?: string | null;
  ownerName?: string | null;
  ownerRole?: string | null;
  ownerPhoto?: string | null;
}

const EMPTY: AboutContent = { workshopPhotos: [] };

/** Turns `null` and blank strings from Sanity into `undefined`. */
function text(value: string | null | undefined): string | undefined {
  const trimmed = value?.trim();
  return trimmed ? trimmed : undefined;
}

async function loadAbout(): Promise<AboutContent> {
  if (!isSanityConfigured()) return EMPTY;

  try {
    const raw = await sanityFetch<RawAbout | null>(ABOUT_QUERY);
    if (!raw) return EMPTY;
    return {
      heroPhoto: text(raw.heroPhoto),
      heroAlt: text(raw.heroAlt),
      establishedYear: raw.establishedYear ?? undefined,
      workshopPhotos: (raw.workshopPhotos ?? []).flatMap((photo) =>
        photo.src ? [{ src: photo.src, caption: text(photo.caption) }] : []
      ),
      ownerQuote: text(raw.ownerQuote),
      ownerName: text(raw.ownerName),
      ownerRole: text(raw.ownerRole),
      ownerPhoto: text(raw.ownerPhoto),
    };
  } catch (error) {
    console.error('[sanity] about page failed, hiding its optional sections:', error);
    return EMPTY;
  }
}

export const getAbout = cache(loadAbout);
