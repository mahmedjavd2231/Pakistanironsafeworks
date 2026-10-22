'use client';

/**
 * The Sanity Studio must run in the browser (client component).
 * Importing sanity.config.ts in a server component causes the build error
 * "createContext is not a function".
 */
import { NextStudio } from 'next-sanity/studio';
import config from '../../../sanity.config';

export default function Studio() {
  return <NextStudio config={config} />;
}
