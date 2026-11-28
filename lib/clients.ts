import { cache } from 'react';
import { isSanityConfigured } from './sanity/config';
import { sanityFetch } from './sanity/fetch';
import { CLIENT_LOGOS_QUERY } from './sanity/queries';

export interface ClientLogo {
  id: string;
  name: string;
  url: string | null;
  src: string;
  width: number;
  height: number;
}

type RawClientLogo = Partial<ClientLogo> & { id: string };

/**
 * Client logos added in /studio → Client logos.
 * There are no built-in logos (we never invent clients): if none are added, or the
 * admin panel can't be reached, the strip is simply not shown.
 */
async function loadClientLogos(): Promise<ClientLogo[]> {
  if (!isSanityConfigured()) return [];
  try {
    const raw = await sanityFetch<RawClientLogo[] | null>(CLIENT_LOGOS_QUERY);
    return (raw ?? [])
      .filter((r): r is RawClientLogo & { src: string; name: string } => Boolean(r.src && r.name))
      .map((r) => ({
        id: r.id,
        name: r.name,
        url: r.url || null,
        src: r.src,
        width: r.width || 300,
        height: r.height || 100,
      }));
  } catch (error) {
    console.error('[sanity] client logos failed, hiding the strip:', error);
    return [];
  }
}

export const getClientLogos = cache(loadClientLogos);
