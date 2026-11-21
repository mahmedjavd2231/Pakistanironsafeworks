import { timingSafeEqual } from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { revalidateTag } from 'next/cache';
import categoriesData from '@/content/categories.json';
import productsData from '@/content/products.json';
import galleryData from '@/content/gallery.json';
import { CategorySchema, ProductSchema } from '@/lib/schema';
import { SANITY_API_VERSION, SANITY_DATASET, SANITY_PROJECT_ID } from '@/lib/sanity/config';
import { SANITY_CACHE_TAG } from '@/lib/sanity/fetch';

/**
 * ONE-TIME IMPORT. Copies everything that is currently on the website into the admin panel:
 * categories, products, gallery photos, all pictures, the logo and the main picture.
 *
 * How to use (see docs/ADMIN_GUIDE.md):
 *   1. Add SANITY_WRITE_TOKEN (Editor token) in Vercel -> Environment Variables, and Redeploy.
 *   2. Open  https://pakistanironsafeworks.com/api/import-sanity?secret=YOUR_REVALIDATE_SECRET
 *   3. Afterwards delete SANITY_WRITE_TOKEN in Vercel (this switches the page off) and the token in Sanity.
 *
 * Safe to run again: existing items are never overwritten or duplicated.
 */
export const dynamic = 'force-dynamic';
export const maxDuration = 60;

const API = `https://${SANITY_PROJECT_ID}.api.sanity.io/v${SANITY_API_VERSION}`;

const CONTENT_TYPES: Record<string, string> = {
  svg: 'image/svg+xml',
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  webp: 'image/webp',
};

interface ExistingDoc {
  _id: string;
  _type: string;
  slug?: string | null;
}

interface GalleryRow {
  id: string;
  title: string;
  title_ur?: string;
  category: string;
  src: string;
  caption?: string;
}

function secretsMatch(provided: string, expected: string): boolean {
  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

const publishedId = (id: string) => id.replace(/^drafts\./, '');
const isLocalPath = (value: string | undefined | null): value is string =>
  typeof value === 'string' && value.startsWith('/');

async function sanityJson<T>(
  url: string,
  init: Omit<RequestInit, 'headers'> & { headers?: Record<string, string> },
  token: string
): Promise<T> {
  const res = await fetch(url, {
    ...init,
    headers: { Authorization: `Bearer ${token}`, ...init.headers },
    cache: 'no-store',
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`Sanity ${res.status}: ${text.slice(0, 300)}`);
  return JSON.parse(text) as T;
}

async function uploadImage(origin: string, path: string, token: string): Promise<string> {
  const file = await fetch(`${origin}${path}`, { cache: 'no-store' });
  if (!file.ok) throw new Error(`Could not read ${path} from the website (${file.status})`);
  const data = await file.arrayBuffer();

  const filename = path.split('/').pop() ?? 'image';
  const ext = filename.split('.').pop()?.toLowerCase() ?? 'svg';
  const result = await sanityJson<{ document: { _id: string } }>(
    `${API}/assets/images/${SANITY_DATASET}?filename=${encodeURIComponent(filename)}`,
    {
      method: 'POST',
      headers: { 'Content-Type': CONTENT_TYPES[ext] ?? 'application/octet-stream' },
      body: data,
    },
    token
  );
  return result.document._id;
}

export async function GET(request: NextRequest) {
  const expected = process.env.SANITY_REVALIDATE_SECRET;
  const provided = request.nextUrl.searchParams.get('secret') ?? '';
  if (!expected || !provided || !secretsMatch(provided, expected)) {
    return NextResponse.json({ ok: false, message: 'Unauthorized' }, { status: 401 });
  }

  const token = process.env.SANITY_WRITE_TOKEN;
  if (!token) {
    return NextResponse.json(
      { ok: false, message: 'Import is switched off: SANITY_WRITE_TOKEN is not set in Vercel.' },
      { status: 503 }
    );
  }

  try {
    const origin = request.nextUrl.origin;
    const categories = categoriesData.map((c) => CategorySchema.parse(c));
    const products = productsData.map((p) => ProductSchema.parse(p));
    const gallery = galleryData as GalleryRow[];

    /* 1. What already exists in the admin panel (so nothing is duplicated). */
    const existing = await sanityJson<{ result: ExistingDoc[] }>(
      `${API}/data/query/${SANITY_DATASET}?perspective=raw&query=${encodeURIComponent(
        '*[_type in ["category","product","galleryItem","siteSettings"]]{_id,_type,"slug":slug.current}'
      )}`,
      { method: 'GET' },
      token
    );
    const existingCategoryId = new Map<string, string>();
    const existingProductSlugs = new Set<string>();
    const existingIds = new Set<string>();
    for (const doc of existing.result ?? []) {
      existingIds.add(publishedId(doc._id));
      if (doc._type === 'category' && doc.slug) existingCategoryId.set(doc.slug, publishedId(doc._id));
      if (doc._type === 'product' && doc.slug) existingProductSlugs.add(doc.slug);
    }

    /* 2. Upload every picture used on the website (each file only once). */
    const paths = new Set<string>(['/brand/icon.svg', '/placeholders/hero-placeholder.svg']);
    for (const c of categories) if (isLocalPath(c.image)) paths.add(c.image);
    for (const p of products) for (const img of p.images) if (isLocalPath(img.src)) paths.add(img.src);
    for (const g of gallery) if (isLocalPath(g.src)) paths.add(g.src);

    const assetIds = new Map<string, string>();
    const warnings: string[] = [];
    const pathList = [...paths];
    for (let i = 0; i < pathList.length; i += 5) {
      await Promise.all(
        pathList.slice(i, i + 5).map(async (path) => {
          try {
            assetIds.set(path, await uploadImage(origin, path, token));
          } catch (error) {
            warnings.push(`${path}: ${error instanceof Error ? error.message : String(error)}`);
          }
        })
      );
    }

    const imageRef = (path: string | undefined | null) => {
      const id = path ? assetIds.get(path) : undefined;
      return id ? { _type: 'image', asset: { _type: 'reference', _ref: id } } : undefined;
    };

    /* 3. Build the documents. */
    const docs: Record<string, unknown>[] = [];
    const skipped: string[] = [];

    for (const c of categories) {
      if (existingCategoryId.has(c.slug)) {
        skipped.push(`category ${c.slug} (already exists)`);
        continue;
      }
      docs.push({
        _id: `category-${c.slug}`,
        _type: 'category',
        name: c.name,
        name_ur: c.name_ur,
        slug: { _type: 'slug', current: c.slug },
        intro: c.intro,
        intro_ur: c.intro_ur,
        image: imageRef(c.image),
        order: c.order,
      });
      existingCategoryId.set(c.slug, `category-${c.slug}`);
    }

    products.forEach((p, index) => {
      if (existingProductSlugs.has(p.slug)) {
        skipped.push(`product ${p.slug} (already exists)`);
        return;
      }
      const categoryId = existingCategoryId.get(p.category);
      if (!categoryId) {
        skipped.push(`product ${p.slug} (category ${p.category} not found)`);
        return;
      }
      docs.push({
        _id: `product-${p.slug}`,
        _type: 'product',
        name: p.name,
        name_ur: p.name_ur,
        slug: { _type: 'slug', current: p.slug },
        category: { _type: 'reference', _ref: categoryId },
        short: p.short,
        short_ur: p.short_ur,
        description: p.description,
        description_ur: p.description_ur,
        features: p.features ?? [],
        features_ur: p.features_ur ?? [],
        tags: p.tags ?? [],
        specs: Object.entries(p.specs ?? {})
          .filter(([, value]) => value)
          .map(([label, value], i) => ({ _key: `spec-${i}`, _type: 'spec', label, value })),
        images: p.images.flatMap((img, i) => {
          const ref = imageRef(img.src);
          return ref ? [{ _key: `img-${i}`, ...ref, alt: img.alt, alt_ur: img.alt_ur }] : [];
        }),
        featured: Boolean(p.featured),
        customSize: p.customSize !== false,
        priceNote: p.priceNote ?? 'Price on request',
        status: p.status ?? 'published',
        sortOrder: index + 1,
      });
    });

    gallery.forEach((g, index) => {
      const image = imageRef(g.src);
      if (!image) return;
      docs.push({
        _id: `gallery-${g.id}`,
        _type: 'galleryItem',
        image,
        title: g.title,
        title_ur: g.title_ur,
        category: g.category,
        caption: g.caption ?? '',
        sortOrder: index + 1,
      });
    });

    if (!existingIds.has('siteSettings')) {
      docs.push({
        _id: 'siteSettings',
        _type: 'siteSettings',
        logo: imageRef('/brand/icon.svg'),
        heroImage: imageRef('/placeholders/hero-placeholder.svg'),
      });
    }

    /* 4. Save everything in one go. createIfNotExists never overwrites anything you edited. */
    const mutations = docs.map((doc) => ({
      createIfNotExists: JSON.parse(JSON.stringify(doc)) as Record<string, unknown>,
    }));
    await sanityJson<unknown>(
      `${API}/data/mutate/${SANITY_DATASET}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mutations }),
      },
      token
    );

    revalidateTag(SANITY_CACHE_TAG);

    return NextResponse.json({
      ok: true,
      message:
        'Done. Open /studio to see everything. Now delete SANITY_WRITE_TOKEN in Vercel and the import token in Sanity.',
      imagesUploaded: assetIds.size,
      documentsCreated: docs.length,
      skipped,
      warnings,
    });
  } catch (error) {
    return NextResponse.json(
      { ok: false, message: error instanceof Error ? error.message : String(error) },
      { status: 500 }
    );
  }
}
