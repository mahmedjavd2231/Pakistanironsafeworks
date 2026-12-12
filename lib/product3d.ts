import type { BuilderDesign, BuilderPreset } from '@/components/site/builder/engine';
import type { Product } from './schema';

/** Which builder item each product category uses. Categories not listed get no 3D model. */
const TYPE_BY_CATEGORY: Record<string, BuilderPreset['type']> = {
  safes: 'safe',
  'digital-imported-safes': 'safe',
  vaults: 'safe',
  almirahs: 'almirah',
  'fireproof-almirahs': 'almirah',
  'fire-resistant-almirah': 'almirah',
  lockers: 'lockers',
  'file-cabinets': 'cabinet',
  'office-tables': 'table',
};

/**
 * Reads "H19″ x W14″ x D13″" or "36" x 24" x 24"" (height × width × depth) from the
 * product's size spec. Returns nothing if the spec is missing or unclear.
 */
function parseSize(specs: Product['specs']): Pick<BuilderPreset, 'h' | 'w' | 'd'> {
  const entry = Object.entries(specs).find(([label]) => /size|dimension/i.test(label));
  const value = entry?.[1];
  if (!value) return {};
  const tagged = (letter: string) => {
    const m = value.match(new RegExp(`${letter}\\s*(\\d+(?:\\.\\d+)?)`, 'i'));
    return m ? Number(m[1]) : undefined;
  };
  const h = tagged('H'), w = tagged('W'), d = tagged('D');
  if (h && w && d) return { h, w, d };
  const nums = (value.match(/\d+(?:\.\d+)?/g) ?? []).map(Number);
  if (nums.length >= 3) return { h: nums[0], w: nums[1], d: nums[2] };
  if (nums.length === 2) return { h: nums[0], w: nums[1] };
  if (nums.length === 1) return { h: nums[0] };
  return {};
}

function parseDrawers(specs: Product['specs']): number | undefined {
  const value = Object.entries(specs).find(([label]) => /drawer/i.test(label))?.[1];
  const n = value?.match(/\d+/);
  return n ? Number(n[0]) : undefined;
}

/** What the website works out on its own from category, name and specs. */
export function autoPreset(p: {
  category: string;
  slug?: string;
  name?: string;
  specs: Product['specs'];
}): BuilderPreset | null {
  const type = TYPE_BY_CATEGORY[p.category];
  if (!type) return null;

  const text = `${p.slug ?? ''} ${p.name ?? ''}`.toLowerCase();
  const lock: BuilderPreset['lock'] =
    /digital|biometric|electronic/.test(text) || p.category === 'digital-imported-safes'
      ? 'digital'
      : /combination|dial/.test(text)
        ? 'dial'
        : undefined;

  return { type, ...parseSize(p.specs), lock, drawers: type === 'cabinet' ? parseDrawers(p.specs) : undefined };
}

/** Admin values win over the automatic ones. Null when the 3D model is switched off or unknown. */
export function resolvePreset(auto: BuilderPreset | null, admin: Product['model3d']): BuilderPreset | null {
  if (admin?.enabled === false) return null;
  const type = admin?.type ?? auto?.type;
  if (!type) return null;
  const pick = <K extends keyof BuilderPreset>(k: K) => (admin?.[k] ?? auto?.[k]) as BuilderPreset[K];
  return { type, h: pick('h'), w: pick('w'), d: pick('d'), lock: pick('lock'), drawers: pick('drawers') };
}

/** The builder's starting point for a product page, or null for no 3D model. */
export function productPreset(product: Product): BuilderPreset | null {
  return resolvePreset(autoPreset(product), product.model3d);
}

/** The full design saved from the admin 3D editor, if any. */
export function savedDesign(product: Product): BuilderDesign | undefined {
  const json = product.model3d?.design;
  if (!json) return undefined;
  try {
    return JSON.parse(json) as BuilderDesign;
  } catch {
    return undefined;
  }
}

/**
 * Browser side of "View in 3D": reads one product from Sanity's public CDN and returns its
 * builder start (preset, saved design, name). Used by /design?product=<slug>.
 */
export async function loadProduct3d(
  slug: string,
  projectId: string,
  dataset: string
): Promise<{ preset?: BuilderPreset; initial?: BuilderDesign; productName?: string } | null> {
  const query =
    '*[_type == "product" && slug.current == $slug][0]{name, "slug": slug.current, "category": category->slug.current, "specs": specs[]{label, value}, model3d}';
  const url = `https://${projectId}.apicdn.sanity.io/v2024-01-01/data/query/${dataset}?query=${encodeURIComponent(query)}&$slug=${encodeURIComponent(JSON.stringify(slug))}`;
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const raw = (await res.json()).result as {
      name?: string;
      slug?: string;
      category?: string;
      specs?: { label?: string; value?: string }[] | null;
      model3d?: Product['model3d'] | null;
    } | null;
    if (!raw?.category) return null;
    const specs: Product['specs'] = {};
    for (const r of raw.specs ?? []) if (r.label && r.value) specs[r.label] = r.value;
    const model3d = raw.model3d ?? undefined;
    const preset = resolvePreset(autoPreset({ category: raw.category, slug: raw.slug, name: raw.name, specs }), model3d);
    if (!preset) return null;
    let initial: BuilderDesign | undefined;
    try {
      initial = model3d?.design ? (JSON.parse(model3d.design) as BuilderDesign) : undefined;
    } catch {
      initial = undefined;
    }
    return { preset, initial, productName: raw.name };
  } catch {
    return null;
  }
}
