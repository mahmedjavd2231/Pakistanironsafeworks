import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

export default createMiddleware(routing);

export const config = {
  // Match all pathnames except for:
  // - /api routes
  // - /studio (the Sanity admin panel)
  // - /_next (Next.js internals)
  // - /_vercel (Vercel internals)
  // - Static files with extensions (e.g. favicon.ico, images)
  matcher: ['/((?!api|studio|_next|_vercel|brand|placeholders|.*\\..*).*)'],
};
