# 08 — Implementation Plan (phased, with prompts)

Each phase: **Goal → Tasks → Acceptance checks → Prompt for the IDE agent**. Run phases in order; after each, run `npm run lint && npm run typecheck && npm run build` and open the site.

Estimated effort for an AI-assisted build: 1–3 days total.

---
## Phase 0 — Project setup
**Tasks**
1. `npx create-next-app@latest` (TypeScript, Tailwind, App Router, ESLint, `src` dir **off**, import alias `@/*`).
2. Install: `next-intl zod react-hook-form @hookform/resolvers fuse.js lucide-react clsx tailwind-merge resend next-mdx-remote gray-matter` + dev: `vitest @playwright/test prettier`.
3. Create folder structure from 06 §2; copy `docs/data/products.seed.json` → `content/products.json` & `content/categories.json` split; create `content/site.json`.
4. Configure fonts via `next/font` (Barlow Condensed, Inter, Noto Nastaliq Urdu).
5. Add tokens (03 §1) to `globals.css` and `tailwind.config.ts`.
6. i18n routing (`en` default unprefixed, `ur`), middleware, `dir`/`lang` on `<html>`.
7. `.env.example`, `README.md`, scripts.
**Accept:** `npm run dev` shows blank localized home at `/` and `/ur` with correct dir/fonts.
**Prompt:** "Execute Phase 0 of /docs/08_IMPLEMENTATION_PLAN.md exactly. Use 06_TECH_ARCHITECTURE.md for structure and 03 for tokens. Stop when acceptance checks pass and summarize."

---
## Phase 1 — Brand assets & design system
**Tasks**
1. Create SVG logo set per 02 §4 (`public/brand/`), favicon set, `og-default.png` (generate via script or `opengraph-image.tsx`).
2. Create placeholder SVGs for each category/product (`public/placeholders/`): steel gradient + safe-door icon + label.
3. Build `components/ui` (Button, Input, Textarea, Select, Checkbox, Accordion, Dialog, Toast, Badge, Skeleton) per 03 §2.
4. Build site components: Header (+ mobile drawer + LangSwitch), Footer, StickyActionBar, SectionHeading, TrustStrip, Steps, WhatsAppButton, ReviewBadge, MapEmbed, Breadcrumbs, FloatingWhatsApp.
5. Build `/design` (dev-only) page showing all components in EN and UR.
**Accept:** all components render in light/dark sections, EN/UR, keyboard accessible, 360px OK.
**Prompt:** "Execute Phase 1. Follow 02_BRAND_IDENTITY.md and 03_DESIGN_SYSTEM_UI.md. Create the logo as original SVG (safe door with dial). Build the component library and a dev-only /design showcase page."

---
## Phase 2 — Content layer & data
**Tasks**
1. `lib/schema.ts` Zod schemas (06 §3); `lib/products.ts` loaders (`getProducts`, `getByCategory`, `getProduct`, `getRelated`) validating at build.
2. `content/categories.json`, `products.json` (from seed), `faq.json` (04), `gallery.json` (placeholders), `reviews.json` (`[]`).
3. `messages/en.json` + `messages/ur.json` with all strings from 04.
4. `lib/hours.ts` (open/closed in Asia/Karachi), `lib/whatsapp.ts` (message builder).
5. Unit tests for schema, whatsapp builder, hours.
**Accept:** invalid content fails build with clear error; tests pass.
**Prompt:** "Execute Phase 2. Implement the content layer and Zod validation exactly as in 06. Use docs/data/products.seed.json. Add unit tests."

---
## Phase 3 — Core pages
**Tasks:** Home, About, Contact, FAQ, Privacy, Terms, 404 — using copy in 04 (EN+UR). Implement all home sections from 03 §3 wireframe. Use placeholder images.
**Accept:** every section from 04 Home present; no layout shift; Lighthouse mobile ≥ 90 locally.
**Prompt:** "Execute Phase 3. Build Home, About, Contact, FAQ, Privacy, Terms and 404 using the exact copy in 04_SITEMAP_AND_CONTENT.md in both English and Urdu. Keep sections and order per the wireframe."

---
## Phase 4 — Catalogue
**Tasks:** `/products` with filters/search/URL state; category pages; product detail with gallery, specs, JSON-LD, related, CTA stack with prefilled WhatsApp; ProductCard; empty states.
**Accept:** 05 §5 criteria; all seed products reachable; product pages statically generated for both locales.
**Prompt:** "Execute Phase 4. Implement the product catalogue per 05_FEATURES_SPEC.md §5 and the layouts in 03 §3."

---
## Phase 5 — Custom safes, size customizer & quote flow
**Tasks:** `/custom-safes`, `SizeCustomizer` with live SVG preview, `/quote` + QuoteForm, `/api/quote` with Zod, honeypot, rate limit, Resend email, optional webhook, success state with WhatsApp continuation, modal quote trigger from CTAs.
**Accept:** 05 §3 and §4 criteria. Test: submit valid → email (use Resend test mode or log to console when `RESEND_API_KEY` is empty); invalid blocked.
**Prompt:** "Execute Phase 5. Build the custom safes page, SizeCustomizer (SVG preview) and the quote form + API route per 05 §3–4 and 06 §4. If no RESEND_API_KEY, log the payload server-side and still return ok."

---
## Phase 6 — Gallery, blog, remaining pages
**Tasks:** `/gallery` (lightbox, filters), blog scaffold with 3 seed MDX posts (write them per 04), reading time, article JSON-LD, related posts, sitemap entries.
**Accept:** keyboard-accessible lightbox; blog posts render in EN (UR optional/fallback).
**Prompt:** "Execute Phase 6 from the plan. Write the three seed blog posts with accurate, non-promissory content."

---
## Phase 7 — SEO, analytics, performance, accessibility
**Tasks:** `lib/seo.ts` metadata + JSON-LD (07 §3), `sitemap.ts`, `robots.ts`, `manifest.ts`, hreflang, OG images, GA4 + consent banner, event tracking (05 §8), security headers, image optimisation pass, axe-core audit, Lighthouse CI.
**Accept:** Rich Results Test valid for LocalBusiness/FAQ/Product; Lighthouse mobile ≥ 90 on all four categories; axe: 0 critical.
**Prompt:** "Execute Phase 7. Implement everything in 07_SEO_LOCAL_ANALYTICS.md and the performance/accessibility rules in 03 §5–6. Report Lighthouse scores for Home, a category, a product and /quote."

---
## Phase 8 — QA, deploy, handoff
**Tasks:** Playwright smoke tests (home loads, language switch, filter products, quote validation, WhatsApp link href), cross-browser/mobile checks (Android Chrome 360×800, iPhone SE, desktop), content review against `10_OWNER_TODO.md`, deployment per 09, write `README.md` (run, edit content, add a product, change phone number, deploy) and `docs/DECISIONS.md`.
**Accept:** 09 launch checklist all green.
**Prompt:** "Execute Phase 8: add e2e smoke tests, finalise README with a non-developer guide to editing products and contact details, and prepare deployment per 09_DEPLOY_AND_LAUNCH.md."

---
## Phase 9 (after launch) — Content & growth
Replace placeholders with real photos; add real specs and (optional) prices; add real review excerpts; publish blog; start Google Business posts; add Phase-2 backlog items (05 §12) as needed.

---
## Troubleshooting prompts
- "Urdu text is clipped/misaligned": "Increase line-height for `[lang=ur]` to 2, check `font-feature-settings` and logical spacing utilities."
- "Layout shift on images": "Ensure width/height or `fill` with aspect-ratio container; add `sizes`."
- "Hydration mismatch on hours badge": "Compute open/closed in `useEffect` and render a neutral placeholder on the server."
