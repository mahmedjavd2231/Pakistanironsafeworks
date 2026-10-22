/**
 * Sanity connection settings.
 * The project ID is not a secret. It is public information used by the website to read content.
 */
export const SANITY_PROJECT_ID = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'td56ez4q';
export const SANITY_DATASET = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
export const SANITY_API_VERSION = '2025-01-01';

/** Optional: only needed if the dataset is set to Private. Never expose this in client code. */
export const SANITY_READ_TOKEN = process.env.SANITY_API_READ_TOKEN || '';

export function isSanityConfigured(): boolean {
  return Boolean(SANITY_PROJECT_ID && SANITY_DATASET);
}
