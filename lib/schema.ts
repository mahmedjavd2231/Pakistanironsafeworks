import { z } from 'zod';

export const CategorySchema = z.object({
  slug: z.string(),
  name: z.string(),
  name_ur: z.string(),
  intro: z.string(),
  intro_ur: z.string().optional(),
  image: z.string().optional(),
  order: z.number(),
});

export type Category = z.infer<typeof CategorySchema>;

export const ProductSchema = z.object({
  slug: z.string(),
  category: z.string(),
  name: z.string(),
  name_ur: z.string().optional(),
  short: z.string(),
  short_ur: z.string().optional(),
  description: z.string().optional(),
  description_ur: z.string().optional(),
  features: z.array(z.string()).default([]),
  features_ur: z.array(z.string()).optional(),
  tags: z.array(z.string()).default([]),
  specs: z.record(z.string(), z.string().nullable()).default({}),
  images: z
    .array(
      z.object({
        src: z.string(),
        alt: z.string(),
        alt_ur: z.string().optional(),
      })
    )
    .default([]),
  featured: z.boolean().default(false),
  customSize: z.boolean().default(true),
  priceNote: z.string().default('Price on request'),
  status: z.enum(['draft', 'published']).default('published'),
});

export type Product = z.infer<typeof ProductSchema>;

export const QuoteInputSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(80),
  phone: z.preprocess(
    (v) => (typeof v === 'string' ? v.replace(/[\s-]/g, '') : v),
    z.string().regex(/^(\+92|0)?3\d{9}$/, 'Please enter a valid Pakistani phone number (e.g. 0333 1234567)'),
  ),
  email: z.string().email('Invalid email address').optional().or(z.literal('')),
  city: z.string().max(60).default('Karachi'),
  need: z.enum([
    'home-safe',
    'shop-safe',
    'fireproof-almirah',
    'vault',
    'staff-lockers',
    'file-cabinets',
    'office-tables',
    'other',
  ]),
  quantity: z.coerce.number().int().min(1).max(10000).default(1),
  size: z
    .object({
      h: z.number().optional(),
      w: z.number().optional(),
      d: z.number().optional(),
      unit: z.enum(['in', 'cm']).default('in'),
    })
    .optional(),
  lock: z.enum(['key', 'digital', 'combination', 'unsure']).optional(),
  message: z.string().max(1500).optional(),
  consent: z.literal(true, {
    errorMap: () => ({ message: 'You must consent to being contacted' }),
  }),
  website: z.string().max(0).optional(), // Honeypot field for bot spam
});

export type QuoteInput = z.infer<typeof QuoteInputSchema>;
