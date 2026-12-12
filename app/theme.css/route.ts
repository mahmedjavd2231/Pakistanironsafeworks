import { getBrandKitFresh } from '@/lib/theme/server';
import { themeToCss } from '@/lib/theme/resolve';

/**
 * GET /theme.css: the admin Designer theme (colours, fonts, shape, switches) for every page.
 * Cached on the CDN for 10 seconds, so a published change reaches all pages almost at once.
 * Empty when nothing is saved in the Designer; app/globals.css defaults are used then.
 */
export const dynamic = 'force-dynamic';

export async function GET() {
  const brand = await getBrandKitFresh();
  const css = brand.theme ? themeToCss(brand.theme) : '';
  return new Response(css, {
    headers: {
      'Content-Type': 'text/css; charset=utf-8',
      'Cache-Control': 'public, max-age=0, s-maxage=10, stale-while-revalidate=50',
    },
  });
}
