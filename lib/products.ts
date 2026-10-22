import { cache } from 'react';
import categoriesData from '@/content/categories.json';
import productsData from '@/content/products.json';
import galleryData from '@/content/gallery.json';
import { CategorySchema, ProductSchema, type Category, type Product } from './schema';
import { isSanityConfigured } from './sanity/config';
import { sanityFetch } from './sanity/fetch';
import { CATEGORIES_QUERY, GALLERY_QUERY, PRODUCTS_QUERY } from './sanity/queries';

export interface GalleryItem {
  id: string;
  title: string;
  title_ur?: string;
  category: string;
  src: string;
  caption: string;
}

/* ------------------------------------------------------------------ */
/* Fallback content (the JSON files in /content).                      */
/* Used when Sanity is unreachable, not configured, or still empty.    */
/* ------------------------------------------------------------------ */
const fallbackCategories: Category[] = categoriesData.map((c) => CategorySchema.parse(c));
const fallbackProducts: Product[] = productsData.map((p) => ProductSchema.parse(p));
const fallbackGallery: GalleryItem[] = galleryData as GalleryItem[];

/** Sanity returns `null` for empty fields; our schemas expect them to be missing. */
function stripNulls<T>(value: T): T {
  return JSON.parse(JSON.stringify(value, (_key, v) => (v === null ? undefined : v))) as T;
}

interface RawSpec {
  label?: string | null;
  value?: string | null;
}

async function loadCategories(): Promise<Category[]> {
  if (!isSanityConfigured()) return fallbackCategories;

  try {
    const raw = await sanityFetch<unknown[]>(CATEGORIES_QUERY);
    const parsed: Category[] = [];

    for (const item of raw ?? []) {
      const clean = stripNulls(item) as Record<string, unknown>;
      const fallback = fallbackCategories.find((c) => c.slug === clean.slug);
      const result = CategorySchema.safeParse({
        ...clean,
        name_ur: clean.name_ur ?? fallback?.name_ur ?? '',
        intro: clean.intro ?? fallback?.intro ?? '',
        image: clean.image ?? fallback?.image,
        order: typeof clean.order === 'number' ? clean.order : fallback?.order ?? 999,
      });
      if (result.success) parsed.push(result.data);
    }

    return parsed.length > 0 ? parsed : fallbackCategories;
  } catch (error) {
    console.error('[sanity] categories failed, using fallback JSON:', error);
    return fallbackCategories;
  }
}

async function loadProducts(): Promise<Product[]> {
  if (!isSanityConfigured()) return fallbackProducts;

  try {
    const raw = await sanityFetch<unknown[]>(PRODUCTS_QUERY);
    const parsed: Product[] = [];

    for (const item of raw ?? []) {
      const clean = stripNulls(item) as Record<string, unknown> & { specs?: RawSpec[] };

      const specs: Record<string, string | null> = {};
      for (const row of clean.specs ?? []) {
        if (row.label && row.value) specs[row.label] = row.value;
      }

      const result = ProductSchema.safeParse({
        ...clean,
        short: clean.short ?? '',
        specs,
      });
      if (result.success) {
        parsed.push(result.data);
      } else {
        console.error('[sanity] skipped an invalid product:', clean.slug, result.error.flatten());
      }
    }

    return parsed.length > 0 ? parsed : fallbackProducts;
  } catch (error) {
    console.error('[sanity] products failed, using fallback JSON:', error);
    return fallbackProducts;
  }
}

async function loadGallery(): Promise<GalleryItem[]> {
  if (!isSanityConfigured()) return fallbackGallery;

  try {
    const raw = await sanityFetch<GalleryItem[]>(GALLERY_QUERY);
    const items = (raw ?? []).map((item) => stripNulls(item));
    return items.length > 0 ? items : fallbackGallery;
  } catch (error) {
    console.error('[sanity] gallery failed, using fallback JSON:', error);
    return fallbackGallery;
  }
}

/** `cache` makes sure each request reads from Sanity only once, even if many components ask. */
const getAllCategories = cache(loadCategories);
const getAllProducts = cache(loadProducts);
export const getGallery = cache(loadGallery);

export async function getCategories(): Promise<Category[]> {
  const categories = await getAllCategories();
  return [...categories].sort((a, b) => a.order - b.order);
}

export async function getCategory(slug: string): Promise<Category | undefined> {
  const categories = await getAllCategories();
  return categories.find((c) => c.slug === slug);
}

export async function getProducts(): Promise<Product[]> {
  const products = await getAllProducts();
  return products.filter((p) => p.status === 'published');
}

export async function getProduct(slug: string): Promise<Product | undefined> {
  const products = await getProducts();
  return products.find((p) => p.slug === slug);
}

export async function getProductsByCategory(categorySlug: string): Promise<Product[]> {
  const products = await getProducts();
  return products.filter((p) => p.category === categorySlug);
}

export async function getFeaturedProducts(limit = 4): Promise<Product[]> {
  const products = await getProducts();
  const featured = products.filter((p) => p.featured);
  return (featured.length > 0 ? featured : products).slice(0, limit);
}

export async function getRelatedProducts(
  currentSlug: string,
  category: string,
  limit = 3
): Promise<Product[]> {
  const products = await getProducts();
  return products.filter((p) => p.category === category && p.slug !== currentSlug).slice(0, limit);
}
