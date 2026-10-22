import { timingSafeEqual } from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { revalidateTag } from 'next/cache';
import { SANITY_CACHE_TAG } from '@/lib/sanity/fetch';

/**
 * Sanity webhook target. When content is published in the admin panel, Sanity calls
 *   POST https://pakistanironsafeworks.com/api/revalidate?secret=YOUR_SECRET
 * and the website refreshes its cached pages immediately.
 */
function secretsMatch(provided: string, expected: string): boolean {
  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function POST(request: NextRequest) {
  const expected = process.env.SANITY_REVALIDATE_SECRET;
  const provided =
    request.nextUrl.searchParams.get('secret') ?? request.headers.get('x-revalidate-secret') ?? '';

  if (!expected || !provided || !secretsMatch(provided, expected)) {
    return NextResponse.json({ ok: false, message: 'Unauthorized' }, { status: 401 });
  }

  revalidateTag(SANITY_CACHE_TAG);
  return NextResponse.json({ ok: true, revalidated: true, now: Date.now() });
}
