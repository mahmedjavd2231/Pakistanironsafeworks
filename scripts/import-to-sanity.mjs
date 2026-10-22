/**
 * One-time import: copies the starter categories and products from /content (JSON files)
 * into Sanity so they appear in the admin panel (/studio).
 *
 * Safe to run more than once: existing items are NOT overwritten (createIfNotExists).
 * Photos are not imported (the JSON only has placeholder pictures). Add real photos in /studio.
 *
 * How to run (see docs/ADMIN_GUIDE.md):
 *   1. In sanity.io/manage -> API -> Tokens, create a token named "import" with role Editor.
 *   2. Put it in a file named .env.local:  SANITY_WRITE_TOKEN=your-token-here
 *   3. Run:  npm run import:sanity
 *   4. Delete the "import" token in Sanity afterwards.
 */
import { readFile } from 'node:fs/promises';

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'td56ez4q';
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
const token = process.env.SANITY_WRITE_TOKEN;
const apiVersion = '2025-01-01';

if (!token) {
  console.error('Missing SANITY_WRITE_TOKEN. Put it in .env.local (see docs/ADMIN_GUIDE.md).');
  process.exit(1);
}

const readJson = async (path) => JSON.parse(await readFile(new URL(path, import.meta.url), 'utf8'));
const categories = await readJson('../content/categories.json');
const products = await readJson('../content/products.json');

const key = () => Math.random().toString(36).slice(2, 12);

const categoryDocs = categories.map((c) => ({
  _id: `category-${c.slug}`,
  _type: 'category',
  name: c.name,
  name_ur: c.name_ur,
  slug: { _type: 'slug', current: c.slug },
  intro: c.intro,
  intro_ur: c.intro_ur,
  order: c.order,
}));

const productDocs = products.map((p, index) => ({
  _id: `product-${p.slug}`,
  _type: 'product',
  name: p.name,
  name_ur: p.name_ur,
  slug: { _type: 'slug', current: p.slug },
  category: { _type: 'reference', _ref: `category-${p.category}` },
  short: p.short,
  short_ur: p.short_ur,
  description: p.description,
  description_ur: p.description_ur,
  features: p.features ?? [],
  features_ur: p.features_ur ?? [],
  tags: p.tags ?? [],
  specs: Object.entries(p.specs ?? {})
    .filter(([, value]) => value)
    .map(([label, value]) => ({ _key: key(), _type: 'spec', label, value })),
  featured: Boolean(p.featured),
  customSize: p.customSize !== false,
  priceNote: p.priceNote ?? 'Price on request',
  status: p.status ?? 'published',
  sortOrder: index + 1,
}));

// Remove empty/undefined fields so the documents stay clean.
const clean = (doc) => JSON.parse(JSON.stringify(doc));
const mutations = [...categoryDocs, ...productDocs].map((doc) => ({ createIfNotExists: clean(doc) }));

const response = await fetch(
  `https://${projectId}.api.sanity.io/v${apiVersion}/data/mutate/${dataset}`,
  {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({ mutations }),
  }
);

const body = await response.json();
if (!response.ok) {
  console.error('Import failed:', response.status, JSON.stringify(body, null, 2));
  process.exit(1);
}

console.log(`Done. Processed ${categoryDocs.length} categories and ${productDocs.length} products.`);
console.log('Open /studio to see them. You can now delete the "import" token in sanity.io/manage.');
