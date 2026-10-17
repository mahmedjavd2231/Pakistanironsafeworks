# 06 — Technical Architecture

## 1. Stack (fixed)
- **Next.js 15** (App Router, React 19, TypeScript strict) — static generation + a few API routes
- **Tailwind CSS** with CSS variables from 03
- **next-intl** for i18n (en, ur)
- **Zod** validation; **react-hook-form** for forms
- **fuse.js** client search; **lucide-react** icons; **clsx** + **tailwind-merge**
- **Resend** (email) — alt: Nodemailer SMTP
- Content: JSON + MDX in repo (v1). No database.
- Testing: Vitest (unit for schema/utils), Playwright (smoke e2e), Lighthouse CI optional
- Hosting: **Vercel** (recommended; free tier fits) — alt: Cloudflare Pages / Netlify
- Package manager: npm (or pnpm), Node ≥ 20

## 2. Folder structure

```
/
├─ AGENTS.md
├─ docs/                      ← this spec pack
├─ app/
│  ├─ [locale]/
│  │  ├─ layout.tsx           (fonts, dir, header/footer, sticky bar, analytics)
│  │  ├─ page.tsx             (Home)
│  │  ├─ products/page.tsx
│  │  ├─ products/[category]/page.tsx
│  │  ├─ products/[category]/[slug]/page.tsx
│  │  ├─ custom-safes/page.tsx
│  │  ├─ quote/page.tsx
│  │  ├─ about/page.tsx
│  │  ├─ gallery/page.tsx
│  │  ├─ faq/page.tsx
│  │  ├─ contact/page.tsx
│  │  ├─ blog/page.tsx, blog/[slug]/page.tsx
│  │  ├─ privacy/page.tsx, terms/page.tsx
│  │  └─ not-found.tsx
│  ├─ api/quote/route.ts
│  ├─ sitemap.ts, robots.ts, manifest.ts
│  └─ globals.css
├─ components/
│  ├─ ui/        (Button, Input, Select, Accordion, Dialog, Toast…)
│  └─ site/      (Header, Footer, StickyActionBar, ProductCard, SizeCustomizer, QuoteForm, MapEmbed…)
├─ content/
│  ├─ site.json               (business facts, contact, hours, social)
│  ├─ products.json           (from docs/data/products.seed.json)
│  ├─ categories.json
│  ├─ faq.json
│  ├─ gallery.json
│  ├─ reviews.json            (empty array by default)
│  └─ blog/*.mdx
├─ messages/en.json, messages/ur.json
├─ lib/ (schema.ts, whatsapp.ts, analytics.ts, seo.ts, hours.ts, products.ts, rateLimit.ts)
├─ i18n/ (routing.ts, request.ts), middleware.ts
├─ public/ (brand/, placeholders/, products/, gallery/, og/)
├─ tests/
├─ .env.example
└─ README.md
```

## 3. Data models (TypeScript + Zod)

```ts
// lib/schema.ts
export const Category = z.object({
  slug: z.string(), name: z.string(), name_ur: z.string(),
  intro: z.string(), intro_ur: z.string().optional(),
  image: z.string().optional(), order: z.number()
});

export const Product = z.object({
  slug: z.string(),
  category: z.string(),                // Category.slug
  name: z.string(), name_ur: z.string().optional(),
  short: z.string(), short_ur: z.string().optional(),
  description: z.string().optional(), description_ur: z.string().optional(),
  features: z.array(z.string()).default([]),
  features_ur: z.array(z.string()).optional(),
  tags: z.array(z.enum(["fire-resistant","burglary-resistant","custom-size","digital-lock","key-lock","heavy-duty","bulk-orders"])).default([]),
  specs: z.record(z.string(), z.string().nullable()).default({}), // null/"" = hidden
  images: z.array(z.object({ src: z.string(), alt: z.string(), alt_ur: z.string().optional() })).default([]),
  featured: z.boolean().default(false),
  customSize: z.boolean().default(true),
  priceNote: z.string().default("Price on request"),
  status: z.enum(["draft","published"]).default("published")
});

export const QuoteInput = z.object({
  name: z.string().min(2).max(80),
  phone: z.string().regex(/^(\+92|0)?3\d{2}-?\d{7}$/),
  email: z.string().email().optional().or(z.literal("")),
  city: z.string().max(60).default("Karachi"),
  need: z.enum(["home-safe","shop-safe","fireproof-almirah","vault","staff-lockers","file-cabinets","office-tables","other"]),
  quantity: z.coerce.number().int().min(1).max(10000).default(1),
  size: z.object({ h: z.number().optional(), w: z.number().optional(), d: z.number().optional(), unit: z.enum(["in","cm"]).default("in") }).optional(),
  lock: z.enum(["key","digital","combination","unsure"]).optional(),
  message: z.string().max(1500).optional(),
  consent: z.literal(true),
  website: z.string().max(0).optional()   // honeypot
});
```

`content/site.json` shape:
```json
{
  "name": "Pakistan Iron Safe Works", "short": "PISW",
  "tagline": "Securing What Matters Most",
  "url": "https://pakistanironsafeworks.com",
  "phoneDisplay": "0333 3814911", "phoneTel": "+923333814911",
  "whatsappNumber": "923333814911",
  "email": "",
  "address": { "line1": "Furniture Market, Panjrapur Road", "line2": "Arambagh Road, Aram Bagh", "city": "Karachi", "country": "PK" },
  "geo": { "lat": null, "lng": null },
  "hours": { "timezone": "Asia/Karachi", "open": "11:00", "close": null, "closedDays": ["Sunday"] },
  "social": { "facebook": "https://www.facebook.com/pisw747", "googleListing": "https://www.google.com/search?q=pakistan+iron+safe+works+karachi", "instagram": "", "youtube": "", "tiktok": "" },
  "rating": { "value": 4.1, "count": 15, "source": "Google" },
  "yearEstablished": null, "ownerName": null, "deliveryPolicy": null
}
```

## 4. API
`POST /api/quote` — body `QuoteInput`; validates; rate-limit (in-memory/Upstash optional); rejects honeypot; sends email (Resend) with formatted table; optional POST to `LEADS_WEBHOOK_URL`; returns `{ ok: true }` or `{ ok:false, errors }`. No PII logged. Runtime: Node.

## 5. Environment variables (`.env.example`)
```
NEXT_PUBLIC_SITE_URL=https://pakistanironsafeworks.com
NEXT_PUBLIC_GA_ID=
NEXT_PUBLIC_CLARITY_ID=
NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL=
RESEND_API_KEY=
QUOTE_TO_EMAIL=
QUOTE_FROM_EMAIL=quotes@pakistanironsafeworks.com
LEADS_WEBHOOK_URL=
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
```

## 6. Quality gates
Scripts: `dev`, `build`, `start`, `lint`, `typecheck`, `test`, `e2e`, `lhci`. CI (GitHub Actions): lint + typecheck + build + tests on PR. Husky/lint-staged optional.

## 7. Security
CSP (report-only first), no inline scripts without nonce, sanitize MDX, validate everything server-side, no secrets client-side, rate-limit form, email header injection guarded (strip newlines), file upload disabled in v1 unless storage added.
