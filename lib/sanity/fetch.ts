import {
  SANITY_API_VERSION,
  SANITY_DATASET,
  SANITY_PROJECT_ID,
  SANITY_READ_TOKEN,
} from './config';

/** Cache tag. The /api/revalidate route clears this tag when content changes in Sanity. */
export const SANITY_CACHE_TAG = 'sanity';

/**
 * Minimal GROQ fetcher using the native fetch API (no extra dependency).
 * - Only PUBLISHED documents are returned (perspective=published).
 * - Results are cached for 60 seconds and cleared instantly by the revalidate webhook.
 */
export async function sanityFetch<T>(query: string, options: { revalidate?: number } = {}): Promise<T> {
  const host = SANITY_READ_TOKEN
    ? `${SANITY_PROJECT_ID}.api.sanity.io`
    : `${SANITY_PROJECT_ID}.apicdn.sanity.io`;

  const url = new URL(`https://${host}/v${SANITY_API_VERSION}/data/query/${SANITY_DATASET}`);
  url.searchParams.set('query', query);
  url.searchParams.set('perspective', 'published');

  const headers: HeadersInit = {};
  if (SANITY_READ_TOKEN) {
    headers.Authorization = `Bearer ${SANITY_READ_TOKEN}`;
  }

  const res = await fetch(url.toString(), {
    headers,
    next: { revalidate: options.revalidate ?? 60, tags: [SANITY_CACHE_TAG] },
  });

  if (!res.ok) {
    throw new Error(`Sanity request failed: ${res.status} ${res.statusText}`);
  }

  const json = (await res.json()) as { result: T };
  return json.result;
}
