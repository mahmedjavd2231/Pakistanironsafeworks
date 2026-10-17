# Pakistan Iron Safe Works — Website Build Pack

Domain: **pakistanironsafeworks.com** · Business: manufacturer + shop of iron/steel safes, vaults, lockers and office steel furniture · Karachi, Pakistan

This folder is a complete spec for an AI coding IDE (Cursor, Windsurf, Claude Code, Copilot Agent, Lovable, Bolt, v0, Replit Agent, etc.) to build the entire website.

## Files (read in this order)

| # | File | Purpose |
|---|------|---------|
| 00 | START_HERE.md | How to use this pack + the master prompt |
| 01 | 01_BUSINESS_AND_PRD.md | Facts about the business, goals, audience, scope |
| 02 | 02_BRAND_IDENTITY.md | Name, voice, logo direction, colors, type, imagery |
| 03 | 03_DESIGN_SYSTEM_UI.md | Design tokens, components, layouts, motion, a11y |
| 04 | 04_SITEMAP_AND_CONTENT.md | Every page, section by section, with final copy (EN + Urdu) |
| 05 | 05_FEATURES_SPEC.md | Functional features with acceptance criteria |
| 06 | 06_TECH_ARCHITECTURE.md | Stack, folder structure, data models, API, env vars |
| 07 | 07_SEO_LOCAL_ANALYTICS.md | SEO, schema.org, Google Business, analytics |
| 08 | 08_IMPLEMENTATION_PLAN.md | Phased build plan with copy-paste prompts per phase |
| 09 | 09_DEPLOY_AND_LAUNCH.md | Domain, hosting, DNS, launch QA checklist |
| 10 | 10_OWNER_TODO.md | Things only the owner can supply (photos, prices, WhatsApp, etc.) |
| — | data/products.seed.json | Seed catalogue (structure ready, specs/prices to fill) |
| — | AGENTS.md | Persistent rules for the AI agent (copy to project root; also works as CLAUDE.md / .cursorrules) |

## How to use

1. Create an empty project folder. Copy this whole pack into `/docs` and copy `AGENTS.md` to the project root (rename to `CLAUDE.md` or `.cursorrules` if your IDE needs it).
2. Paste the **Master Prompt** below into your IDE's agent chat.
3. Let it execute **Phase 0 → Phase 8** from `08_IMPLEMENTATION_PLAN.md`, one phase at a time. Each phase has its own prompt and acceptance checks. Review and run the site after each phase.
4. Fill in `10_OWNER_TODO.md` items (real photos, confirmed WhatsApp number, product specs) — the site is built to work with placeholders until then.

## Master Prompt (paste this)

```
You are a senior full-stack engineer and designer. Build the complete website for
"Pakistan Iron Safe Works" (pakistanironsafeworks.com), a Karachi manufacturer and
shop of iron safes, vaults, lockers and steel office furniture.

The full specification is in /docs. Read ALL files in /docs in numeric order before
writing code, plus /docs/data/products.seed.json and /AGENTS.md.

Rules:
- Follow 06_TECH_ARCHITECTURE.md for the stack and folder structure exactly.
- Follow 02 and 03 for brand and design tokens; do not invent a different look.
- Use the copy in 04 verbatim where provided. Never invent certifications, fire
  ratings, prices, awards, client names or review text. Anything unknown must use
  the placeholders defined in 10_OWNER_TODO.md.
- Execute 08_IMPLEMENTATION_PLAN.md phase by phase. After each phase: run
  type-check, lint and build, fix errors, then summarize what was done and stop for
  my confirmation before the next phase.
- The site must be mobile-first, bilingual (English default + Urdu RTL), fast
  (Lighthouse ≥ 90 on mobile) and conversion-focused: every page pushes the visitor
  to WhatsApp / call / quote request.

Start with Phase 0 now.
```

## Important notes on the source material

- The company profile (.docx) contained text only; **no photos were embedded**. All imagery is therefore specified as placeholders with a shot list (see `02_BRAND_IDENTITY.md` §8 and `10_OWNER_TODO.md`).
- The Google listing shows hours "Opens 11 am", closed Sunday. The closing time and exact days are not shown, so they are marked **to confirm**.
- The listing phone `0333 3814911` is assumed to be WhatsApp-enabled — **confirm**.
# 01 — Business Facts & Product Requirements

## 1. Verified business facts (source: company profile .docx + Google Business listing)

| Field | Value |
|---|---|
| Legal/trade name | Pakistan Iron Safe Works (abbr. PISW) |
| Tagline | **Securing What Matters Most** |
| Domain | pakistanironsafeworks.com |
| Type | Manufacturer and shop (store) — safes, vaults, lockers, steel office furniture |
| Industry | Office steel furniture / security equipment |
| Core specialization | Heavy-duty iron safes, vaults and custom lockers |
| Address | Furniture Market, Panjrapur Road, Arambagh Road, Aram Bagh, Karachi, Pakistan |
| Phone | 0333 3814911 (intl: +92 333 3814911) — WhatsApp **to confirm** |
| Hours | Opens 11:00 AM; closed Sunday. Closing time **to confirm** (assume Mon–Sat) |
| Facebook | https://www.facebook.com/pisw747 |
| Google rating | 4.1 ★ from 15 reviews (display as "4.1 on Google", link to the listing) |
| Google self-description | "Deal in all kind of Iron steel office furniture, File cabinets, Heavy duty safe, fireproof almirah, staff locker and office tables" |

### Product categories (the only ones to present as confirmed)
1. Heavy-duty safes (iron/steel)
2. Fire-resistant safes / fireproof almirahs
3. Burglary-proof safes and vaults (custom specification)
4. Staff lockers / commercial lockers (custom compartments)
5. File cabinets
6. Office tables
7. Other iron/steel office furniture

### Value propositions (from profile)
- **Superior build quality** — high-grade metals, structural integrity
- **Custom precision** — every product built to the client's dimensions and requirements
- **Trusted reliability** — proven expertise for commercial and private use

### Customers named in profile
Businesses, institutions, residential clients.

## 2. Goals of the website

1. **Generate enquiries** (WhatsApp / call / quote form) — primary KPI.
2. **Establish trust** — the business has a 4.1 rating on only 15 reviews and no web presence; the site must feel solid, professional and honest.
3. **Showcase the catalogue** so customers can browse before visiting the shop.
4. **Rank locally** for searches like "safe manufacturer Karachi", "iron safe price in Karachi", "fireproof almirah Karachi", "staff locker Karachi", "tijori Karachi".
5. Present **custom manufacturing** as the differentiator (made-to-measure).

## 3. Audience

| Persona | Needs | Behaviour |
|---|---|---|
| Home buyer (jewellery, cash, documents) | Home safe/almirah, trust, price idea | Mobile, WhatsApp-first, Urdu or Roman Urdu searches |
| Shop / trader | Heavy cash safe, burglary resistance | Calls, visits the market |
| Office / institution / school / hospital | Lockers, file cabinets, tables in bulk, quotations | Email/WhatsApp, wants PDF quote, bulk pricing |
| Contractor / interior designer | Custom dimensions, repeat supply | Wants drawings/specs, lead time |

Languages: Urdu, English, Roman Urdu (search terms). Region: Karachi first, then all Pakistan (delivery by arrangement — **to confirm**).

## 4. Scope

**In scope (v1):** brochure/catalogue site, 10 core pages, bilingual EN/UR, product catalogue (filter/search), product detail pages, quote request flow, WhatsApp/call integration, custom-size request, gallery, FAQ, blog scaffold, SEO/schema, analytics, contact + map, sticky action bar.

**Out of scope (v1, later):** online payment/cart, user accounts, admin dashboard (Phase 2: Decap/Sanity CMS), live chat bot, inventory sync.

> Reason for no e-commerce in v1: safes are high-value, custom, heavy items usually purchased after enquiry, price negotiation and delivery/installation coordination. A "Request price" model converts better and avoids publishing unconfirmed prices.

## 5. Success metrics
- ≥ 90 Lighthouse (mobile) Performance/SEO/Accessibility/Best-practices
- Conversion events tracked: `click_whatsapp`, `click_call`, `submit_quote`, `click_directions`
- Google Business profile links to website; ranking in the local pack for primary keywords within 3 months
# 02 — Brand Identity

## 1. Essence
**Promise:** *Securing What Matters Most.*
**Personality:** solid, dependable, no-nonsense, craftsmanlike, quietly premium. Think vault door — heavy, precise, calm. Not flashy, not corporate-cold: a trusted local workshop that builds to your measurements.
**Positioning:** Karachi's made-to-measure iron safe workshop — heavy-duty security you can walk in and inspect.

## 2. Voice & tone
- Plain, confident, short sentences. Respectful (Urdu: "aap" register).
- Concrete over hype: say "built to your exact dimensions" not "world-class solutions".
- Never claim what can't be proven (no "100% burglar proof", no unverified ratings). Use "burglary-resistant", "fire-resistant" and state the specific rating only if the owner supplies it.
- Do: "Tell us the size. We'll build it." / Don't: "Revolutionary next-gen security paradigm."

Words to use: built, forged, welded, steel, lock, secure, custom, measured, made in Karachi (only if confirmed manufactured on site — profile says manufacturer), trusted.

## 3. Name & lockup
- Full: **Pakistan Iron Safe Works**
- Short: **PISW**
- Lockup text: `PAKISTAN` (small, tracked caps) over `IRON SAFE WORKS` (large, condensed caps).
- Domain usage: pakistanironsafeworks.com (lowercase).

## 4. Logo direction (create as SVG in `/public/brand/`)
Build a simple, original wordmark + icon:
- **Icon:** a rounded-square safe door seen front-on: outer square frame, inner inset square, a centred circular dial with 3 tick marks and a small handle bar. Single-colour friendly, reads at 16 px (favicon).
- **Wordmark:** condensed bold sans caps (Barlow Condensed 700/800), letter-spacing +2%.
- Variants required: horizontal lockup, stacked lockup, icon-only, one-colour white, one-colour charcoal. Clear space = height of the dial. Min icon size 16 px, min lockup width 120 px.
- Generate: `logo-horizontal.svg`, `logo-stacked.svg`, `icon.svg`, `favicon.ico`, `apple-touch-icon.png` (180), `og-default.png` (1200×630).
- Owner may later supply an existing logo; the build must make swapping a single file change.

## 5. Colour palette

| Token | Hex | Use |
|---|---|---|
| `steel-950` | #14171A | Deep backgrounds, footer, hero overlay |
| `steel-900` | #1B1F23 | Primary dark surface, headings on light |
| `steel-800` | #262C32 | Cards on dark |
| `steel-600` | #4A545E | Secondary text on light |
| `steel-300` | #B7BFC7 | Borders on dark, muted text on dark |
| `steel-100` | #ECEFF2 | Light surface / section alternate |
| `paper` | #FAFAF8 | Page background (light) |
| `brass-500` | #C8963E | Brand accent (rules, icons, highlights) |
| `brass-600` | #A87A2A | Accent on light (AA text/large) |
| `brass-300` | #E3C186 | Accent on dark |
| `signal-600` | #B3261E | Primary CTA (Request Quote) — vault-lock red |
| `signal-700` | #8F1D17 | CTA hover |
| `whatsapp` | #1FAF5A | WhatsApp button only (never elsewhere) |
| `success` | #1E7D4A | Form success |
| `warning` | #B7791F | Notices |

Rules: 60% paper/steel-100, 30% steel-900/950, 10% brass + signal. CTA red is reserved for the single primary action per view. Verify AA contrast (body text ≥ 4.5:1). Dark sections allowed; no full dark mode toggle in v1.

## 6. Typography
- **Display / headings:** *Barlow Condensed* (600, 700) — industrial, compact, strong for caps headlines.
- **Body / UI:** *Inter* (400, 500, 600).
- **Urdu:** *Noto Nastaliq Urdu* for headings and body (line-height 2.0 minimum for Nastaliq; 1.9 body). Fallback *Noto Naskh Arabic*.
- Load via `next/font` (self-hosted, `display: swap`, subset latin + arabic).
- Scale (mobile → desktop): H1 40→72, H2 30→48, H3 22→28, body 16→18, small 14. Headings uppercase in English with tracking +0.5%; Urdu headings are not uppercased.

## 7. Graphic language
- **Rivet/bolt dots** at card corners (4 small circles) — subtle, used on feature cards.
- **Brass hairline rule** (2 px × 48 px) above section titles.
- **Dial motif:** concentric circle with tick marks as section dividers/background watermark at 4% opacity.
- **Texture:** fine brushed-steel noise on hero (CSS/SVG, ≤ 4 KB).
- Corners: 6 px radius on cards/buttons (squared, sturdy — not pill).
- Shadows: tight, low-spread (`0 1px 0 rgba(0,0,0,.2), 0 8px 24px rgba(0,0,0,.12)`).
- Icons: Lucide, 1.75 stroke, steel-900 or brass.

## 8. Photography & imagery (owner must supply — none were in the profile)
Shoot guidelines: natural daylight or soft studio light, neutral steel-grey or plain wall background, phone in landscape, 3000 px min width, clean floor.

Shot list (minimum viable set):
1. Hero: wide shot of 3–4 safes in the showroom, door open on one.
2. Each product: front closed, door open (interior shelves), lock close-up, side thickness, with a tape measure or person for scale.
3. Workshop: welding, cutting, painting, assembling — people at work (faces only with consent).
4. Lockers installed in an office/school (if available).
5. Shopfront with signboard (for trust and directions).
6. Delivery/installation shot.

**Until photos arrive:** use the generated SVG placeholders in `/public/placeholders/` (steel-grey gradient with safe-door icon and the product name). Mark every placeholder with `data-placeholder="true"` so they're easy to find. **Do not use stock photos of safes presented as the company's own work.**

## 9. Tone examples (use as copy seeds)
- Hero: "Built to Your Measure. Locked for Good."
- Sub: "Heavy-duty iron safes, fire-resistant almirahs and staff lockers — made to your exact size in Karachi."
- CTA: "Get a Quote on WhatsApp" · "Call the Workshop" · "Visit Our Showroom"
- Micro: "Tell us the size. We'll build it."

## 10. Don'ts
- No cartoon locks, no padlock clip-art, no neon, no gradients beyond subtle steel.
- No competing accent colours; no stock "hacker/thief" imagery.
- No unverified badges (ISO, UL, etc.).
# 03 — Design System & UI Implementation

## 1. Tokens (implement in `app/globals.css` as CSS variables + `tailwind.config.ts`)

```css
:root {
  --steel-950:#14171A; --steel-900:#1B1F23; --steel-800:#262C32; --steel-600:#4A545E;
  --steel-300:#B7BFC7; --steel-100:#ECEFF2; --paper:#FAFAF8;
  --brass-300:#E3C186; --brass-500:#C8963E; --brass-600:#A87A2A;
  --signal-600:#B3261E; --signal-700:#8F1D17; --whatsapp:#1FAF5A;
  --radius:6px; --container:1200px; --gutter:20px;
  --shadow-card:0 1px 0 rgba(0,0,0,.12),0 8px 24px rgba(0,0,0,.10);
}
```
Spacing scale: 4/8/12/16/24/32/48/64/96/128. Section vertical padding: 64 mobile / 112 desktop. Container max 1200, gutter 20 mobile / 32 desktop. Breakpoints: 360 base, `sm` 640, `md` 768, `lg` 1024, `xl` 1280.

RTL: use logical properties (`ms-`, `me-`, `ps-`, `pe-`, `text-start`) everywhere so `/ur` flips correctly with `dir="rtl"`. Mirror directional icons (arrows) in RTL.

## 2. Components (build in `components/ui` and `components/site`)

| Component | Spec |
|---|---|
| `Button` | variants: `primary` (signal red), `whatsapp` (green), `secondary` (steel-900), `outline`, `ghost`; sizes sm/md/lg (min height 48px on touch); focus ring 2px brass-500 offset 2px; loading state |
| `SectionHeading` | brass rule + eyebrow (small caps) + H2 + optional lede; alignment prop |
| `Header` | transparent over hero → solid steel-900 on scroll; logo left; nav (Home, Products, Custom Safes, About, Gallery, FAQ, Contact); language switch EN/اردو; "Get Quote" button; mobile: hamburger → full-height drawer, large tap targets, includes call + WhatsApp |
| `StickyActionBar` | mobile only (<768): fixed bottom, 3 equal buttons: Call · WhatsApp · Quote. Hides on scroll-down in forms, 56px high, safe-area padding |
| `Footer` | steel-950; 4 columns (brand blurb + socials, Products links, Company links, Visit us: address/hours/phone); copyright; "Designed for PISW" no third-party credit required |
| `ProductCard` | image (4:3), category chip, name, 1-line description, key tags (e.g. "Fire-resistant", "Custom size"), buttons: "View" + "Ask price" (WhatsApp prefilled). Rivet corners on hover |
| `ProductGallery` | main image + thumbnails, swipe on mobile, zoom modal, keyboard accessible |
| `SpecTable` | definition table from product `specs` (hide empty rows) |
| `CategoryTile` | large image tile with category name + count |
| `TrustStrip` | 3–4 icon+label items: "Made to your size", "Heavy-gauge steel*", "Visit our showroom", "4.1★ on Google" (*only if gauge confirmed else "High-grade metals") |
| `Steps` | numbered process (Tell us → Measure/Design → Build → Deliver) |
| `FAQAccordion` | accessible `<details>`-based or Radix accordion; FAQ schema output |
| `QuoteForm` | see 05 §3 |
| `SizeCustomizer` | see 05 §4 |
| `ReviewBadge` | "4.1 ★ on Google · 15 reviews" linking to the Google listing (static; no fake review text) |
| `MapEmbed` | lazy-loaded Google Maps iframe (click-to-load on slow connections) + "Get Directions" button |
| `Breadcrumbs` | with JSON-LD |
| `WhatsAppButton` | builds `https://wa.me/<number>?text=<encoded prefilled message>`; tracks click event |
| `LangSwitch` | preserves current path across locales |
| `Toast`, `Skeleton`, `EmptyState` | for filter/search/forms |

## 3. Page layout patterns

**Hero (home):** full-width steel-950 with brushed-steel texture, product photo (or placeholder) to the right on desktop / below text on mobile. Eyebrow "Karachi · Manufacturer & Shop". H1 "BUILT TO YOUR MEASURE. LOCKED FOR GOOD." Sub copy. Two CTAs: primary "Request a Quote", whatsapp "Chat on WhatsApp". Beneath: TrustStrip overlapping hero bottom edge.

**Category grid:** 2 cols mobile, 3 cols desktop.
**Product listing:** sticky filter bar (category chips, search box), grid 1 col (≤480) / 2 col / 3 col; infinite "Load more" (12 per page) — or pagination.
**Product detail:** two-column desktop (gallery left, info right sticky); info: name, category, short description, key features list, spec table, CTA stack (WhatsApp prefilled with product name, Call, Quote), "Need a different size?" link to custom page, related products.
**Dark/light rhythm:** alternate `paper` → `steel-100` → `steel-900` sections, avoid more than 2 consecutive same-background sections.

## 4. Motion
- Subtle only: fade-up 12px on section enter (200–300ms, `ease-out`), button press scale .98, dial icon rotates 30° on hover.
- Hero: slow dial watermark rotation (60s linear) — disabled with `prefers-reduced-motion`.
- No parallax, no autoplay carousels, no scroll hijacking.

## 5. Accessibility checklist
- Skip-to-content link; landmarks (`header/nav/main/footer`); one H1 per page.
- Colour contrast AA; focus-visible rings; hit targets ≥ 44×44.
- All images have meaningful `alt` (EN and UR); decorative = `alt=""`.
- Forms: labels, `aria-describedby` errors, inline validation, `inputmode="tel"` for phone.
- Language attribute (`lang="en"` / `lang="ur" dir="rtl"`).
- Keyboard: drawer trap focus, ESC closes; gallery arrows.

## 6. Performance rules
- `next/image` with `sizes`, priority only on hero image; AVIF/WebP; blur placeholders.
- Fonts: 2 families + Urdu subset, `display: swap`, preload display font.
- No heavy animation libraries; CSS-only where possible. Lazy-load map, below-fold images and gallery modal.
- Static generation (SSG/ISR) for all pages.

## 7. Wireframes (ASCII — implement responsively)

```
HOME (desktop)
┌───────────────────────────────────────────────┐
│ [Logo]  Home Products Custom About Gallery  EN|اردو [Get Quote] │
├───────────────────────────────────────────────┤
│ KARACHI · MANUFACTURER & SHOP        ┌───────┐│
│ BUILT TO YOUR MEASURE.               │ safe  ││
│ LOCKED FOR GOOD.                     │ photo ││
│ [Request a Quote] [WhatsApp]         └───────┘│
│ ▢Made to size ▢Quality metals ▢Showroom ▢4.1★ │
├───────────────────────────────────────────────┤
│ SHOP BY CATEGORY  [tile][tile][tile]          │
│                   [tile][tile][tile]          │
├───────────────────────────────────────────────┤
│ CUSTOM-MADE TO YOUR SIZE (dark) + steps 1-4   │
├───────────────────────────────────────────────┤
│ FEATURED PRODUCTS [card][card][card][card]    │
├───────────────────────────────────────────────┤
│ WHY CHOOSE US  ▢▢▢                            │
├───────────────────────────────────────────────┤
│ WORKSHOP / GALLERY strip                      │
├───────────────────────────────────────────────┤
│ FAQ (5)           │ VISIT US: map+hours       │
├───────────────────────────────────────────────┤
│ CTA BAND: Tell us the size. We'll build it.   │
├───────────────────────────────────────────────┤
│ FOOTER                                        │
└───────────────────────────────────────────────┘
MOBILE: single column; sticky bottom bar [Call][WhatsApp][Quote]
```
# 04 — Sitemap & Page Content

Locales: `en` (default, no prefix) and `ur` (`/ur/...`). All copy below has EN + UR. Urdu copy is a professional-quality first draft; have a native speaker review before launch (flag in 10_OWNER_TODO).

Placeholders in `{{DOUBLE_BRACES}}` come from `content/site.json` and are hidden if empty.

## Sitemap

```
/                          Home
/products                  All products (filter/search)
/products/[category]       Category page (safes, fireproof-almirahs, lockers, file-cabinets, office-tables, vaults)
/products/[category]/[slug] Product detail
/custom-safes              Custom-made safes & lockers (size customizer + process)
/quote                     Request a quote (full form)
/about                     About / workshop
/gallery                   Photo gallery (workshop, showroom, installs)
/faq                       FAQ
/contact                   Contact, map, hours
/blog                      (scaffold, empty state OK) 
/blog/[slug]               Articles (3 seed posts)
/privacy                   Privacy policy
/terms                     Terms (short)
/404                       Branded not-found
/sitemap.xml /robots.txt   Generated
```
Nav: Home · Products · Custom Safes · About · Gallery · FAQ · Contact + [Get Quote].

---

## HOME `/`

**Meta title:** Iron Safes, Fireproof Almirahs & Lockers in Karachi | Pakistan Iron Safe Works
**Meta description:** Manufacturer and shop of heavy-duty iron safes, fire-resistant almirahs, staff lockers and steel office furniture in Aram Bagh, Karachi. Made to your size. Call or WhatsApp for a quote.

**Hero**
- EN eyebrow: KARACHI · MANUFACTURER & SHOP
- EN H1: BUILT TO YOUR MEASURE. LOCKED FOR GOOD.
- EN sub: Heavy-duty iron safes, fire-resistant almirahs and staff lockers — made to your exact size in Karachi.
- CTAs: Request a Quote · Chat on WhatsApp
- UR eyebrow: کراچی · مینوفیکچرر اور شاپ
- UR H1: آپ کی ناپ کے مطابق تیار، ہمیشہ کے لیے محفوظ
- UR sub: بھاری لوہے کی تجوریاں، فائر ریزسٹنٹ الماریاں اور اسٹاف لاکرز — کراچی میں آپ کے عین سائز کے مطابق تیار۔
- UR CTAs: کوٹیشن حاصل کریں · واٹس ایپ پر بات کریں

**Trust strip** (EN | UR)
1. Made to your size | آپ کے سائز کے مطابق
2. High-grade metals | اعلیٰ معیار کا دھات
3. Visit our showroom | ہمارے شو روم کا دورہ کریں
4. 4.1★ on Google | گوگل پر 4.1★

**Categories section** — H2 "Shop by Category" / "کیٹیگری کے مطابق دیکھیں". Tiles: Heavy-Duty Safes (بھاری تجوریاں), Fireproof Almirahs (فائر پروف الماریاں), Vaults & Burglary-Resistant Safes (والٹس اور چور سے محفوظ تجوریاں), Staff Lockers (اسٹاف لاکرز), File Cabinets (فائل کیبنٹ), Office Tables (آفس ٹیبلز).

**Custom section (dark)** — H2 "Tell us the size. We'll build it." / "سائز بتائیں، ہم بنا دیں گے۔" Body: "Every safe and locker we make is designed strictly to your dimensions and requirements — for homes, shops, offices, schools and institutions." Steps: 1 Tell us what you need (اپنی ضرورت بتائیں) · 2 We confirm size & design (سائز اور ڈیزائن کی تصدیق) · 3 We build it in our workshop (ہماری ورکشاپ میں تیاری) · 4 Delivery & fitting (ترسیل اور تنصیب — *confirm service*). CTA: Start a custom request.

**Featured products** — 4 cards from seed marked `featured:true`.

**Why choose us** — 3 cards:
- Superior Build Quality — "Crafted from high-grade metals for ultimate structural integrity." | اعلیٰ معیار کی دھات سے تیار، بھرپور مضبوطی کے لیے۔
- Custom Precision — "Every product is designed strictly according to client dimensions and requirements." | ہر پروڈکٹ کلائنٹ کی ناپ اور ضرورت کے عین مطابق ڈیزائن کی جاتی ہے۔
- Trusted Reliability — "Proven expertise in security solutions for commercial and private use." | کمرشل اور نجی استعمال کے لیے سکیورٹی حل میں مہارت۔

**Who we serve** — Homes · Shops & traders · Offices · Schools & institutions (چار آئیکن کارڈز).

**Reviews** — ReviewBadge only ("4.1 ★ on Google · 15 reviews") + button "Read our Google reviews". No fabricated quotes. Optional slot for owner-supplied real review excerpts (`content/reviews.json`, empty by default).

**Gallery strip** — 6 images (placeholders until supplied), link to /gallery.

**FAQ preview** — first 5 FAQs.

**Visit us** — address, hours, phone, map, "Get Directions".

**CTA band** — "Need a safe today? Call or WhatsApp the workshop." Buttons.

---

## PRODUCTS `/products`
H1 "Our Products" / "ہماری مصنوعات". Intro: "Browse safes, almirahs, lockers and steel office furniture. Prices depend on size, steel thickness and lock type — message us for a quote." Filter chips by category, search, "Custom size available" toggle. Empty state: "No products match. Tell us what you need on WhatsApp."
Category pages have unique H1, 2–3 paragraph intro (see seed JSON `categories[].intro`), FAQ for the category, and product grid.

## PRODUCT DETAIL
Template: breadcrumbs; H1 product name; short description; features (bullets); SpecTable (only filled rows; unknown rows hidden; owner fills `specs`); "Price: on request" + CTA stack; "Available in custom sizes" callout; related products; JSON-LD `Product` (no price/offer unless provided; no aggregateRating).
WhatsApp prefilled text: `Assalam o Alaikum, I'm interested in "{product name}" ({url}). Please share price and availability.`

## CUSTOM SAFES `/custom-safes`
H1 "Custom-Made Safes & Lockers". Sections: why custom (fits your space, your valuables, your door/wall) · what you can customise (external size, internal shelves/drawers, door type, lock type, finish colour, number of compartments for lockers, wall/floor anchoring) · process (4 steps) · **SizeCustomizer** (see 05) · FAQ · CTA.
Only list options as "typical" and add the line: "Options depend on the model — we'll confirm what's possible for your requirement."

## ABOUT `/about`
H1 "About Pakistan Iron Safe Works".
Body (use verbatim, then bilingual): "Pakistan Iron Safe Works is a premier manufacturer and designer of high-grade security equipment. Built on a foundation of precision engineering, durability and trust, we specialise in high-security iron safes and commercial storage solutions for businesses, institutions and residential clients." (UR: پاکستان آئرن سیف ورکس اعلیٰ معیار کے سکیورٹی آلات کا ایک ممتاز مینوفیکچرر اور ڈیزائنر ہے۔ درستگی پر مبنی انجینئرنگ، پائیداری اور اعتماد کی بنیاد پر ہم کاروباری اداروں، اداروں اور گھریلو صارفین کے لیے محفوظ لوہے کی تجوریاں اور کمرشل اسٹوریج حل تیار کرتے ہیں۔)
Sections: Our story (use `{{YEAR_ESTABLISHED}}`, `{{OWNER_NAME}}` if provided, else omit) · What we make · Our values (Precision, Durability, Trust) · Workshop & showroom (photos) · Visit us.
Do not claim years, team size or output volume unless provided.

## GALLERY `/gallery`
Filter tabs: Showroom · Workshop · Safes · Lockers · Installations. Masonry grid, lightbox, captions. Data from `content/gallery.json`. Placeholder tiles with "Photos coming soon — visit our showroom" if empty.

## FAQ `/faq` (EN | UR; ensure answers don't promise unconfirmed things — items marked ⚑ need owner confirmation)
1. **Do you make safes to custom sizes?** Yes. Every product is designed according to the client's dimensions and requirements. Send us your size on WhatsApp or the quote form. | جی ہاں۔ ہر پروڈکٹ کلائنٹ کی ناپ اور ضرورت کے مطابق ڈیزائن کی جاتی ہے۔ اپنا سائز واٹس ایپ یا کوٹیشن فارم پر بھیجیں۔
2. **Are your safes fire-resistant and burglary-proof?** We make fire-resistant and burglary-resistant safes. Exact protection depends on the model, steel build and lock. Ask us for the specification of the model you're considering. | ہم فائر ریزسٹنٹ اور چوری سے محفوظ تجوریاں بناتے ہیں۔ حفاظت کی سطح ماڈل، اسٹیل اور لاک پر منحصر ہے۔
3. **How much does a safe cost?** Price depends on size, steel thickness, lock type and finish. Message us your requirement for a quote. | قیمت سائز، اسٹیل کی موٹائی، لاک اور فنش پر منحصر ہے۔ کوٹیشن کے لیے اپنی ضرورت بھیجیں۔
4. **Do you supply lockers and furniture for offices and institutions?** Yes — staff lockers, file cabinets, office tables and other iron/steel furniture, including bulk orders. | جی ہاں — اسٹاف لاکرز، فائل کیبنٹ، آفس ٹیبل اور دیگر لوہے/اسٹیل کا فرنیچر، بلک آرڈر سمیت۔
5. **Where are you located?** Furniture Market, Panjrapur Road, Aram Bagh, Karachi. | فرنیچر مارکیٹ، پنجرا پور روڈ، آرام باغ، کراچی۔
6. **What are your opening hours?** Open Monday to Saturday from 11:00 AM ⚑ closing time; closed on Sunday. | پیر سے ہفتہ صبح 11 بجے سے ⚑؛ اتوار بند۔
7. **Do you deliver outside Karachi?** ⚑ `{{DELIVERY_POLICY}}` — default text: "Contact us with your city and we'll confirm delivery options." | اپنا شہر بتائیں، ہم ترسیل کے اختیارات کی تصدیق کریں گے۔
8. **Do you offer installation / fitting?** ⚑ default: "Ask us — we'll confirm installation for your location and product."
9. **How long does a custom order take?** ⚑ default: "Lead time depends on size and quantity; we'll confirm when you place the enquiry."
10. **Do you provide a warranty?** ⚑ default: "Ask about warranty for the model you choose." (Do not state a period.)
11. **How do I choose the right safe size?** List what to store (cash, jewellery, documents, laptops), measure the biggest item, add 20–30% spare space, check door and wall access.

## CONTACT `/contact`
H1 "Visit or Contact Us". Cards: Phone (tap-to-call) · WhatsApp · Address · Hours · Facebook. Map embed. Short contact form (name, phone, message). Directions button: `https://www.google.com/maps/search/?api=1&query=Pakistan+Iron+Safe+Works+Aram+Bagh+Karachi`.
Hours display: "Mon–Sat from 11:00 AM · Sunday closed" and `{{CLOSING_TIME}}` when provided.

## QUOTE `/quote`
See 05 §3. Reassurance text: "We reply on WhatsApp or by phone during working hours." Show hours.

## BLOG (3 seed articles, 500–700 words each, no unverifiable claims)
1. "How to Choose the Right Safe for Your Home or Shop"
2. "Fire-Resistant vs Burglary-Resistant Safes: What's the Difference?"
3. "Staff Lockers for Offices and Schools: A Buying Guide"
(Agent should write these from general, accurate knowledge; avoid specific standards claims about the company's products.)

## Legal pages
Privacy: what the quote form collects (name, phone, email optional, message), used only to respond; analytics cookies disclosure; contact for deletion. Terms: info on site is indicative, prices on request, product images may vary.

## Global strings
- Call: "Call 0333 3814911" · WhatsApp: "WhatsApp us" · Quote: "Request a Quote"
- Footer blurb: "Manufacturer and shop of iron safes, vaults, lockers and steel office furniture in Karachi. Securing what matters most."
- Copyright: "© {year} Pakistan Iron Safe Works. All rights reserved."
# 05 — Functional Features & Acceptance Criteria

## 1. Bilingual (EN / UR RTL)
- `next-intl`, locales `en` (default, unprefixed) and `ur` (`/ur`). `hreflang` alternates + `x-default`.
- Language switch keeps current route. Direction and font switch by locale.
- All strings in `messages/*.json`; product content has `name_ur`, `description_ur` fields (fallback to EN if missing).
- **Accept:** `/ur` pages render RTL with no layout breakage at 360px; Nastaliq line-height not clipped.

## 2. WhatsApp / Call integration
- Config in `content/site.json`: `whatsappNumber` ("923333814911"), `phoneDisplay`, `phoneTel` ("+923333814911").
- `WhatsAppButton` accepts `message` prop; default message: "Assalam o Alaikum, I'd like a quote from Pakistan Iron Safe Works."
- Product pages prefill product name + URL. Custom page prefills the chosen dimensions.
- Floating WhatsApp button on desktop (bottom-right); sticky action bar on mobile.
- **Accept:** clicking opens wa.me with encoded text; fires `click_whatsapp` with `{location, product}`; `tel:` links work.

## 3. Quote request flow (`/quote` and modal from CTAs)
Fields: Name* · Phone* (PK format, validated `03XX-XXXXXXX` or `+923XXXXXXXXX`) · Email (optional) · City (default Karachi) · I need: (select: Safe for home / Safe for shop / Fireproof almirah / Vault / Staff lockers / File cabinets / Office tables / Other) · Quantity · Size (optional: H×W×D in inches/cm, unit toggle) · Preferred lock (Key / Digital / Combination / Not sure) · Message · Photo/attachment (optional, ≤ 5 MB, jpg/png/pdf — optional in v1) · Consent checkbox.
Behaviour:
- Zod schema shared client/server; inline errors; honeypot field + simple rate limit (5/hour/IP) for spam.
- On submit: POST `/api/quote` → send email to `QUOTE_TO_EMAIL` via Resend (or SMTP), and respond success. Success screen offers "Continue on WhatsApp" with a prefilled summary message (so lead isn't lost if email fails).
- Fallback: if API fails, show message + WhatsApp/call buttons.
- Store leads: v1 append to email only; optional `LEADS_WEBHOOK_URL` (Google Sheets via Apps Script) — implement as optional env.
- **Accept:** valid submit → 200 + success state + email delivered; invalid → field errors; bot honeypot rejected; works without JS for basic POST (progressive enhancement optional).

## 4. Size customizer (`SizeCustomizer` on /custom-safes and product pages)
- Inputs: Type (safe / locker / almirah / cabinet), Height, Width, Depth (unit toggle in/cm), Compartments/shelves count, Lock type, Colour (swatches: charcoal, grey, cream, navy, brown, black — "finish options to be confirmed").
- A simple **SVG front-view preview** scaled proportionally (not 3D) showing outer box, shelves lines, dial/handle. Updates live.
- Computes nothing about price. Button "Send this spec on WhatsApp" builds a message: "Custom request: Safe, H 36 × W 24 × D 18 in, 2 shelves, digital lock, charcoal."
- Also "Add to quote form" which prefills `/quote`.
- **Accept:** values clamp to sensible ranges (e.g., 6–96 in), preview updates, message encodes correctly in both locales.

## 5. Product catalogue
- Source: `content/products/*.json` or single `data/products.json` validated by Zod at build.
- Listing: filter by category (chips), tags (fire-resistant, custom size, digital lock), text search (client-side fuse.js over name/description/tags), sort (featured/name). URL-synced filters (`?category=&q=`).
- Detail: gallery, specs, features, related, CTA stack, JSON-LD.
- "Compare" (optional, nice-to-have): select up to 3 → side-by-side spec table.
- **Accept:** 12+ seed products render; filters work; share URL restores state; empty states.

## 6. Gallery & lightbox
Masonry grid, category tabs, keyboard lightbox, lazy images, captions, swipe on mobile.

## 7. Map & hours
- `MapEmbed` loads on click (shows static placeholder + "Load map"). Directions deep link.
- Open/closed indicator computed on client in `Asia/Karachi` timezone: "Open now · closes {{CLOSING_TIME}}" / "Closed · Opens Mon 11:00 AM" (Sunday closed; if closing time unknown show "Open today from 11:00 AM").

## 8. Analytics & events
- GA4 (`NEXT_PUBLIC_GA_ID`) loaded after consent/idle; Microsoft Clarity optional.
- Custom events: `click_whatsapp`, `click_call`, `click_directions`, `submit_quote`, `use_customizer`, `view_product`, `change_language`.
- Cookie notice (simple, non-blocking banner) with Accept/Decline; GA loads only on accept (or use cookieless Plausible alternative — configurable).

## 9. Search (header)
Command-style quick search over products (fuse.js) with keyboard shortcut `/`. Optional in v1.

## 10. Blog scaffold
MDX posts in `content/blog`, listing + detail, reading time, OG image, related posts, article JSON-LD.

## 11. Utility
- Branded 404 with product links and WhatsApp CTA.
- `robots.txt`, `sitemap.xml`, `manifest.webmanifest` (PWA icons, theme colour steel-900).
- Print stylesheet for product pages (spec sheet printable) — nice-to-have.
- Security headers (CSP report-only, X-Frame-Options, Referrer-Policy, Permissions-Policy).

## 12. Phase-2 backlog (do not build now)
Admin CMS for products (Decap/Sanity), PDF catalogue download, WhatsApp Business catalogue sync, online enquiries dashboard, Urdu voice search, testimonials with real customer photos, EMI/instalment info.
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
# 07 — SEO, Local SEO & Analytics

## 1. Target keywords
| Intent | English | Roman Urdu / Urdu |
|---|---|---|
| Core | iron safe Karachi, safe manufacturer Karachi, steel safe maker Karachi | tijori Karachi, لوہے کی تجوری کراچی, تجوری بنانے والے |
| Fire | fireproof almirah Karachi, fire resistant safe Pakistan | fireproof almari, فائر پروف الماری |
| Security | burglary proof safe Karachi, vault Karachi | چور سے محفوظ تجوری |
| Office | staff locker Karachi, steel locker manufacturer, file cabinet Karachi, steel office table | اسٹاف لاکر کراچی |
| Local | safe shop Aram Bagh, furniture market Aram Bagh safe | آرام باغ تجوری |
| Custom | custom safe Pakistan, made to measure safe | سائز کے مطابق تجوری |

Primary page → keyword mapping: Home (iron safe Karachi), /products/safes, /products/fireproof-almirahs, /products/lockers (staff locker Karachi), /products/file-cabinets, /products/office-tables, /custom-safes (custom safe).

## 2. On-page rules
- Unique `<title>` (≤ 60 chars) and meta description (≤ 155) per page; pattern `"{Page} | Pakistan Iron Safe Works, Karachi"`.
- One H1; descriptive H2/H3; alt text includes product and city only where natural.
- Canonical URLs; `hreflang` en/ur/x-default; clean slugs (`/products/safes/heavy-duty-iron-safe`).
- Internal links: every product ↔ category ↔ custom page ↔ quote.
- OG/Twitter images: default `og-default.png`; per-product OG generated via `opengraph-image.tsx` (name + steel background + logo).
- Image filenames descriptive (`heavy-duty-iron-safe-karachi.avif`).

## 3. Structured data (JSON-LD; implement in `lib/seo.ts`)
- **Organization + LocalBusiness** (use `@type`: `["LocalBusiness","Store"]`) on every page via layout: name, url, logo, image, telephone `+923333814911`, address (streetAddress "Furniture Market, Panjrapur Road, Arambagh Road, Aram Bagh", addressLocality Karachi, addressCountry PK), `openingHoursSpecification` (Mon–Sat opens 11:00; closes only if confirmed), `sameAs` [Facebook, Google listing], `areaServed` Karachi, `priceRange` omitted unless provided, `hasMap`.
- `aggregateRating` on LocalBusiness **only** with the real Google figures (4.1 / 15) and only if the owner is comfortable; otherwise omit. Never add to products.
- `Product` (name, image, description, brand = company, category; no offers unless a price is supplied).
- `BreadcrumbList`, `FAQPage` (faq page + category pages), `Article` (blog), `WebSite` with `SearchAction` (optional).

## 4. Technical SEO
- `sitemap.xml` (all locales, `lastmod`), `robots.txt` (allow all, sitemap link), no-index for `/api`, thank-you states.
- Core Web Vitals: LCP < 2.5s, CLS < 0.1, INP < 200ms.
- 301 redirect `www` → apex (or reverse) at host level; force HTTPS + HSTS.
- Verify in Google Search Console (DNS TXT) and Bing Webmaster; submit sitemap.

## 5. Google Business Profile (owner action — checklist)
1. Claim/verify listing "Pakistan Iron Safe Works" (use "Own this business?").
2. Add website `https://pakistanironsafeworks.com` (listing currently says "Add website").
3. Set categories: primary "Safe & vault shop" (or closest available), secondary "Office furniture store", "Metal fabricator" (if available).
4. Confirm hours (Mon–Sat 11:00–close; Sunday closed), phone, address pin on map.
5. Upload ≥ 15 real photos (see 02 §8), add products with photos, add services.
6. Add the description from 04 About (≤ 750 chars). Add Q&A seeds.
7. Ask happy customers for reviews (print a QR card linking to the review URL); reply to all reviews.
8. Add UTM to website link: `?utm_source=google&utm_medium=organic&utm_campaign=gbp`.

## 6. Other citations
Facebook page (`/pisw747`) — link site in About, add WhatsApp button, post product photos weekly; Instagram, YouTube Shorts (workshop clips), Pakistani directories (Yellow Pages PK, OLX business profile, Karachi market associations). Keep NAP (name/address/phone) identical everywhere: "Pakistan Iron Safe Works, Furniture Market, Panjrapur Road, Arambagh Road, Aram Bagh, Karachi — 0333 3814911".

## 7. Content plan (post-launch, 1 post/2 weeks)
Safe size guide · How to pick a lock type · Almirah vs safe · School locker planning · Office furniture checklist · "Behind the workshop" posts. Roman-Urdu titles for Urdu readers.

## 8. Analytics
- GA4 + Search Console linked; conversions: `click_whatsapp`, `click_call`, `submit_quote`.
- Dashboard weekly: sessions by city, top pages, conversion events, queries.
- Optional: call tracking number later (keep NAP consistent if used).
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
# 09 — Domain, Hosting, Deployment & Launch

Domain: **pakistanironsafeworks.com** (owner confirms they own it and where it's registered).

## 1. Hosting (recommended: Vercel)
1. Push the project to a private GitHub repo.
2. Vercel → New Project → import repo → framework Next.js (auto). Add env vars from 06 §5 (Production + Preview).
3. Deploy; confirm preview URL works.
4. Vercel → Project → Domains → add `pakistanironsafeworks.com` and `www.pakistanironsafeworks.com`. Set apex as primary, redirect www → apex (or reverse; pick one).

## 2. DNS (at the registrar — e.g. Namecheap/GoDaddy/PKNIC reseller)
Use exactly the records Vercel displays; typically:
| Type | Host | Value |
|---|---|---|
| A | @ | 76.76.21.21 |
| CNAME | www | cname.vercel-dns.com |
Remove conflicting parked-page A/CNAME records. SSL is automatic. Propagation: minutes to 24 h.
(Alternative: Cloudflare Pages / Netlify — same idea, use their records.)

## 3. Business email (optional but recommended)
Google Workspace or Zoho Mail free tier → `info@pakistanironsafeworks.com`, `quotes@…`. Add MX + SPF + DKIM + DMARC. Use `quotes@` as `QUOTE_FROM_EMAIL` and verify the domain in Resend (add its DNS records).

## 4. Pre-launch QA checklist
**Content**
- [ ] No `{{placeholders}}` visible; no lorem ipsum; no invented claims (search for "ISO", "certified", "years", "award")
- [ ] Phone, address, hours, WhatsApp verified by owner
- [ ] Urdu copy reviewed by a native speaker
- [ ] Real photos in place (or placeholders clearly acceptable)
**Functional**
- [ ] All CTAs: call, WhatsApp, quote, directions work on Android + iOS
- [ ] Quote form → email received by owner; spam honeypot works
- [ ] Language switch preserves page; `/ur` RTL correct
- [ ] 404 page, sitemap.xml, robots.txt reachable
**Quality**
- [ ] Lighthouse mobile ≥ 90 (Perf/Access/Best/SEO) on Home, Category, Product, Quote
- [ ] axe: no critical issues; keyboard-only navigation OK
- [ ] Tested: Chrome Android 360px, Safari iPhone, Chrome/Edge desktop, slow 3G throttle
**SEO**
- [ ] Titles/descriptions unique; canonical + hreflang correct
- [ ] Rich Results Test passes (LocalBusiness, FAQ, Product, Breadcrumb)
- [ ] Search Console verified; sitemap submitted; Bing Webmaster added
- [ ] GA4 receives events (`click_whatsapp`, `submit_quote`)
**Security**
- [ ] HTTPS only, HSTS, security headers; no secrets in client bundle

## 5. Launch day
1. Switch DNS; wait for SSL; test live URL.
2. Add website URL to Google Business Profile + Facebook page + WhatsApp Business profile.
3. Submit sitemap in Search Console. Request indexing for Home + top pages.
4. Print QR code (site + Google review link) for the shop counter and invoices; add URL to signboard/visiting cards.
5. Post launch announcement on Facebook with product photos.

## 6. Maintenance
- Edit content in `/content/*.json` (README explains); push to GitHub → auto-deploys.
- Monthly: check forms deliver, uptime (UptimeRobot free), Search Console errors, update dependencies (`npm outdated`).
- Backups: GitHub is the source of truth; keep `.env` values in a password manager.
- Costs: domain ~yearly renewal; Vercel hobby free (upgrade if commercial terms require → Pro); Resend free tier (3k emails/month); GA/Clarity free.

> Note: Vercel's free Hobby plan is for non-commercial use; a business site should use Pro, or choose Cloudflare Pages / Netlify free tiers. Owner to decide.
# 10 — Owner To-Do: Information & Assets Needed

The site is built to launch with placeholders, but it will convert far better with real material. Items are ordered by impact. Fill the **Value** column or send the assets to whoever manages the build; the AI agent maps each to a field in `content/*.json`.

## A. Must confirm (affects correctness)
| # | Item | Currently assumed | Value / answer |
|---|---|---|---|
| 1 | WhatsApp number | 0333 3814911 has WhatsApp | |
| 2 | Closing time | unknown — site says "Opens 11:00 AM" | |
| 3 | Working days | Monday–Saturday, closed Sunday | |
| 4 | Business email address | none — quotes go to this | |
| 5 | Do you own pakistanironsafeworks.com? Registrar? | assumed yes | |
| 6 | Exact map pin / Google Maps link | address text only | |
| 7 | Delivery policy (Karachi / nationwide) | "contact us" | |
| 8 | Installation service offered? | "ask us" | |
| 9 | Typical lead time for custom orders | "we'll confirm" | |
| 10 | Warranty offered (period & terms) | not stated | |

## B. Photos & video (highest conversion impact)
Follow the shot list in `02_BRAND_IDENTITY.md` §8. Minimum:
- [ ] 1 hero showroom photo (landscape)
- [ ] 8–12 product photos (closed, open, lock close-up, scale)
- [ ] 5+ workshop photos (welding, cutting, painting)
- [ ] Shopfront/signboard
- [ ] Any installed lockers/office jobs
- [ ] Existing logo file (if any; AI, SVG, PNG ≥ 1000 px) — otherwise the generated logo is used
- [ ] 15–30 s workshop video clips (optional; for Reels/Shorts)

## C. Product information (for each product)
Name · category · outer size (H×W×D) · inner size · steel thickness · fire-resistance claim **only if tested/known** · lock types · weight · colours · shelves/drawers · use case · price or "from" price (optional) · photos.
Fill `docs/data/products.seed.json` → `specs`. Empty fields are hidden automatically; **nothing is invented**.

## D. Trust material (only if true)
- [ ] Year established
- [ ] Owner/founder name and a short story (and a photo with consent)
- [ ] Notable clients/institutions you can name (with permission)
- [ ] Any certifications / test reports
- [ ] 3–5 real customer review excerpts (with permission) → `content/reviews.json`
- [ ] Number of years/units — use only verifiable numbers

## E. Accounts to create/provide
- [ ] Google Business Profile ownership (claim "Own this business?")
- [ ] Google Analytics 4 property ID, Search Console access
- [ ] Facebook page admin (to add website/WhatsApp button)
- [ ] Resend (or other) email account for form emails
- [ ] GitHub account (repo ownership) and Vercel/Cloudflare account

## F. Review tasks
- [ ] Native Urdu speaker proofreads `/ur` copy and product names
- [ ] Owner approves FAQ answers marked ⚑ in 04
- [ ] Owner approves logo and colours

## Placeholder conventions used by the build
| Token | Where used | Hidden when empty? |
|---|---|---|
| `{{YEAR_ESTABLISHED}}` | About, schema | yes |
| `{{OWNER_NAME}}` | About | yes |
| `{{CLOSING_TIME}}` | Hours, schema, FAQ | falls back to "from 11:00 AM" |
| `{{DELIVERY_POLICY}}` | FAQ | falls back to "contact us" |
| `images: []` | Product/gallery | shows branded SVG placeholder, `data-placeholder="true"` |
# AGENTS.md — Rules for the AI agent (Pakistan Iron Safe Works website)

## Project
Marketing + catalogue + lead-generation website for a Karachi safe manufacturer/shop. Domain: pakistanironsafeworks.com. Specs live in /docs (read them first).

## Hard rules
1. **Never fabricate facts.** No invented certifications, fire-rating standards, prices, years in business, client lists, awards, reviews, team names or statistics. Use the placeholders in docs/10_OWNER_TODO.md (e.g. `{{YEAR_ESTABLISHED}}`) and render them gracefully (hide the element if the value is empty).
2. Only confirmed real facts: name, tagline, address, phone 0333 3814911, Facebook /pisw747, Google rating 4.1 from 15 reviews, product categories listed in docs/01.
3. Stack is fixed: Next.js (App Router) + TypeScript + Tailwind CSS + next-intl. No extra UI kits that change the look; shadcn/ui primitives allowed.
4. Mobile-first. Test at 360px width first. Most visitors are on Android phones on mobile data.
5. Bilingual: English (default, `/`) and Urdu (`/ur`, RTL). Every user-facing string lives in `messages/en.json` and `messages/ur.json`.
6. Performance budget: LCP < 2.5s on mobile 4G, total JS per page < 150 KB gzip, all images via `next/image` with width/height, AVIF/WebP.
7. Accessibility: WCAG 2.2 AA — contrast, focus rings, alt text, labels, keyboard operable, `prefers-reduced-motion` respected.
8. Primary conversion actions on every page: WhatsApp, Call, Request Quote. Keep the sticky mobile action bar.
9. Keep components small, typed, and documented; no `any`. Run `npm run lint && npm run typecheck && npm run build` before declaring a phase done.
10. Do not commit secrets. Use `.env.local` and keep `.env.example` updated.

## Workflow
- Work phase by phase per docs/08_IMPLEMENTATION_PLAN.md. At the end of each phase: report what changed, how to run it, and what's next; then wait.
- If a spec is ambiguous, choose the simplest option consistent with docs and note the assumption in `docs/DECISIONS.md`.

## Code style
- Functional React components, server components by default, client components only where interactivity is needed.
- Tailwind with design tokens from docs/03 defined in `tailwind.config.ts` / CSS variables; no hard-coded hex in components.
- Content in `/content` (JSON/MDX), not hard-coded in JSX.
