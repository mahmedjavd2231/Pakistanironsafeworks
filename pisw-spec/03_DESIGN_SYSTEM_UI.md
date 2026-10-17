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
