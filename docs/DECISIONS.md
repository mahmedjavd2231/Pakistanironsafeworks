
## Green theme (Pakistan flag green)
- The "steel" colour scale (class names `steel-*`) now holds flag-green shades; base green is #01411C (dark) with light green-tinted neutrals. Class names were kept so no page code changed.
- Colours are stored as R G B channels in `app/globals.css` and read by Tailwind with `<alpha-value>`, so opacity classes like `bg-steel-900/80` work. Before this, those classes and `steel-50/200/400/500/700` were not defined and silently did nothing.
- Gold (brass) accents, red main button and the WhatsApp green button were left unchanged.
- To try another green, change the `--steel-*` values at the top of `app/globals.css`.

## Designer page (colours, fonts & brand kit) — admin-configurable design
- **Where:** a single Sanity document `brandKit` (id `brandKit`), shown in /studio as "Designer" with an **Edit** form and a **Live preview** view (`sanity/components/DesignerPreview.tsx`). Same pattern as `siteSettings`; no separate admin app.
- **How it reaches the site:** `lib/theme/server.ts` fetches the published document; `lib/theme/resolve.ts` turns it into the same CSS variables already used everywhere (`--steel-*`, `--paper`, `--brass-*`, `--signal-*`, `--whatsapp`, `--radius`, `--shadow-card`, plus new `--font-heading` / `--font-body`). The layout injects them as `<style id="brand-theme">` and adds `data-*` switches on `<html>`. No client JS is added to the public site.
- **Fallback:** no Designer document, or Sanity unreachable → nothing is injected and `app/globals.css` (flag green) is used. The "Flag green & gold" preset reproduces the current values exactly (checked shade-by-shade).
- **Colour scales:** the admin picks one dark "main" colour; the 50–950 scale is mixed from it with white/black. Presets may pin hand-tuned shades. Values are validated hex, so the injected CSS can't contain anything else.
- **Fonts:** next/font needs fonts at build time, so the choices are a fixed list declared in `lib/fonts.ts` with `preload: false`. Browsers only download fonts that are used, so unused choices cost nothing for visitors. Urdu font is fixed (Noto Nastaliq Urdu).
- **Corners:** Tailwind `rounded-sm/md/lg/xl` now derive from `--radius` (default 6px gives the old 4/6/8/12px).
- **Hard-coded colours removed** from the custom-size safe drawing and the hero dial (now use tokens). Product finish swatches in the size customiser stay fixed because they are real paint colours.
- **Not themed:** placeholder SVG pictures in /public (green drawings) — they're meant to be replaced by real photos.
- **Accessibility:** the live preview shows WCAG AA contrast checks. The default WhatsApp green (#1FAF5A) with white text is 2.9:1 (below 4.5:1). Left unchanged to keep the current look; the owner can pick a darker green in the Designer.

## Home page: client logo strip replaces the "Workshop & Showroom" gallery strip
- Removed the dark "Workshop & Showroom" gallery strip from the home page (photos are still on /gallery). The hero picture caption is unchanged.
- Added a "Our clients · Trusted by" logo strip directly under the hero + trust strip. Logos are `clientLogo` documents in /studio → Client logos (add with +, delete, hide, order).
- No built-in/placeholder logos (AGENTS.md rule 1: never fabricate clients). With no logos, or Sanity unreachable, the strip renders nothing.
- Static wrapped row, not an auto-scrolling marquee (spec 03 §4: no autoplay carousels). Logos are greyscale and turn to colour on hover. Server component only, so no client JS.

## Designer: colours as CSV + light/dark mode
- **CSV:** one line of 5 hex codes in a fixed order — `main, background, highlight, button, whatsapp` (`lib/theme/csv.ts`). Presets are shown in this format with "Use this preset" / "Copy"; pasted CSV fills the five colour fields (`sanity/components/ColorsCsvInput.tsx`). The `colorsCsv` field is a helper and stores nothing; it patches the document via `useDocumentOperation`.
- **Mode:** `light` (default) / `dark` / `auto` (`prefers-color-scheme`). Dark mode re-maps the `--steel-*` scale, `--paper` and new `--surface` (card/input background, used by `.bg-white`) to dark neutrals tinted with the main colour. Already-dark sections (header, footer, brushed hero, `bg-steel-8xx/9xx`, red/WhatsApp buttons) keep light-mode values via a CSS scope, so no component changes were needed. Gold labels and red text links switch to lighter shades on dark backgrounds. All presets pass WCAG AA in dark mode.
- No visitor-facing light/dark toggle (would need client JS); "Auto" covers visitors' own preference.

## Home page CTA band: gold instead of red
- The "Need a safe or steel furniture today?" band at the bottom of the home page was red (`bg-signal-600`). It is now the brand highlight colour (`bg-brass-500`) with the darkest brand colour for text (`text-steel-950`, 6.3:1 with the default preset). Red stays for the main action buttons only.
- The Designer preview checks this pair ("Dark text on highlight band").
- Dark mode: `bg-brass-*` sections keep their light-mode colours. Fixed the keep-selector to match only classes that start with the prefix, so variants like `selection:bg-brass-500` on `<body>` (or `hover:bg-steel-800`) no longer keep the whole page light.

## Home hero: product picker (adapted from a sneaker "colourway selector" design)
- **What:** `components/site/hero/HeroPicker.tsx` + `hero-picker.css` replace the old text + photo hero. Up to 12 real products (with a real photo, featured first) are shown one at a time: big photo in the middle, product name huge behind it, facts top right, thumbnails underneath, Call / WhatsApp / Request a quote along the bottom. Each product has its own colour theme (`content/hero-themes.json`); the hero background and text re-theme when the product changes. The rest of the site keeps the Designer (brand kit) colours — the themes are scoped to the hero only.
- **Facts only (AGENTS.md rule 1):** the design's "member points / GOLD rank", prices, shipping progress and add-to-bag were replaced with real things: Google rating 4.1 · 15 reviews, "Karachi", "Made to your size", "Delivery & placement" (from the home page steps), and the three primary actions. The thumbnail dot marks *featured* products.
- **Dropped on purpose:** autoplay (spec 03 §4: no autoplay carousels) and mouse-wheel stepping (it would trap visitors in the hero and block scrolling to the rest of the page). Inputs: arrow buttons, ← / → keys, thumbnails, touch swipe.
- **Photos:** product photos are JPGs with grey studio backgrounds, not transparent cut-outs, so each sits in a rounded white-bordered frame instead of floating. Uploading transparent PNG cut-outs would let them float like the original design (frame styling in `.hp-card`).
- **Urdu:** the giant name animates word by word (letters join in Urdu script) and the halves are ordered right-to-left. The hero stage itself is laid out left-to-right in both languages.
- **h1:** the page heading (`hero.title`) is the small caps line above the product summary (bottom left).
- **Font:** Schibsted Grotesk via next/font (`--font-hero`, not preloaded) — only the home page uses it.
- **Motion:** intro, switching, hover parallax and idle float are off under `prefers-reduced-motion`. Before JS runs the intro, elements are hidden only when scripting is on, with a 4 s CSS failsafe.

## Design & accessibility review (light mode)
- **Light mode feels light:** header, mobile menu, home hero (`.bg-hero`), trust strip, "Tell us the size" steps, map card (`.bg-map-light`), sticky mobile bar, product/category cards and inner-page CTA boxes moved from dark green/red to light surfaces (page-end CTAs use the gold band style). Footer stays dark as the page anchor. Placeholder SVGs now have light backgrounds; their duplicate in-image titles were removed (cards show the name).
- **Contrast (WCAG AA):** WhatsApp green #1FAF5A → #178244 (white text 2.9 → 4.9:1); `--brass-600` #A87A2A → #86601F for gold text on light; grey text uses `steel-600`+; decorative step numbers solid gold. Custom highlight colours from the Designer are auto-darkened for gold text.
- **Structure:** one h1 per page (`SectionHeading as="h1"`), heading levels in order, every form control labelled, finish swatches are a labelled button group with `aria-pressed`, visible text = accessible name on buttons/links, decorative icons `aria-hidden`, 44px touch targets on main actions, sticky bar is a `<nav>`, skip-to-content link, `aria-current` on nav, catch-all route so unknown URLs show the localized 404.
- **i18n:** shared strings that were hard-coded English (home sections, map, review badge, menu) now in `messages/en.json` + `ur.json`. Inner-page body copy (About, Custom Safes, Quote, Blog, Privacy, Terms) is still English-only on /ur — needs Urdu copy from the owner.
- **Result:** axe-core (WCAG 2.0/2.1/2.2 A+AA + best practice) on all 28 pages (EN + UR) at 390px: 0 issues (was 8 issue types, ~430 nodes).

### Home hero: which products the slider shows
- The owner asked to drop these from the hero slider: both Fire Resistant Almirahs, Digital Combination Iron Safe, the 4-drawer and 3-drawer File Cabinets, and Steel Office Table. They are listed in `content/hero-picker.json` (`excludeProducts`), so the list can change without touching code.
- Digital Imported Safes appears as one slide in the middle (`middleCategory`), linking to its category page, instead of its 14 individual models.
- Call, WhatsApp and Request a quote sit together bottom right as one matched button set; the WhatsApp fill is darkened slightly from the CMS green so white text passes AA.

### Home hero: floating product cut-outs and bottom layout
- The hero shows each product as a transparent cut-out (background removed), floating with no photo frame; the thumbnails show the cut-outs with no disc behind them. Files: `public/images/hero-cutouts/<slug>.webp`, listed in `content/hero-picker.json` `cutouts`. A slide without a cut-out falls back to the framed photo.
- Cut-outs were made once from the Sanity photos with the @imgly/background-removal-node AI model, run locally outside the project (the tool is not a project dependency). CSS-only blending was tried first and dropped: it washed out colours or left a glow. When a hero product photo changes, its cut-out must be remade.
- Removed from the hero: the "Made to your size" pill, "Delivery & placement", the shield badge and the yellow "featured" dots (screen readers still hear "featured").
- The hero no longer shows each product's description. The slogan (page heading) sits large and centred at the top of the hero in the hero display font (Schibsted Grotesk), split after its first sentence onto two lines with the second line in the red accent; the brown selection dot and "Selected" label under the active thumbnail were removed (aria-current still marks it); the Call / WhatsApp / Quote group is centred at the bottom.

### Tablet action bar and on-demand Urdu fonts
- The sticky Call / WhatsApp / Quote bar now shows up to 1023px (`lg:hidden`), because the header only shows its own actions from 1024px. Before this, tablets (768–1023px) had no conversion buttons at all.
- Noto Nastaliq Urdu and Noto Sans Arabic are no longer preloaded (`preload: false`). English pages no longer download ~400 KB of Urdu fonts; Urdu pages fetch them when text needs them. The "اردو" label in the language switcher uses the system font on English pages so it does not trigger the download.

### Quote form submits to WhatsApp
- No email service is configured on Vercel (`RESEND_API_KEY` / `QUOTE_TO_EMAIL` empty), so quote requests were only written to the server log and never reached the shop.
- Submit now opens WhatsApp to the shop number (0300 2224060) with every field filled in; the customer presses Send. A copy is still posted to `/api/quote` in the background, so email delivery starts working as soon as those two settings are added.
- Phone validation now ignores spaces and dashes ("0333 1234567" was rejected before, although it is the placeholder format).

### Urdu removed (2026-12-12, owner's request)
- The site is English only: no language switch, no `/ur` pages, no Urdu fonts, no right-to-left styles, no Urdu fields in `content/*.json` or in the Sanity admin.
- `/ur` and `/ur/*` redirect permanently (308) to the English page, so Google results and shared links keep working.
- Urdu text already saved in Sanity stays stored but is no longer shown or editable.

### Design-your-own builder (`/design`)
- Ported from the sample the owner approved on localhost: CSS-3D model, drag-and-drop layout board for safe, almirah, file cabinet, staff lockers and office table, and a drawing (PNG) of the design for the quote.
- `components/site/builder/engine.js` is the sample's plain-JS engine (typed through `engine.d.ts`, skipped by ESLint) and loads after the page, so first-load JS stays at 113 KB. Styles in `builder.css` are scoped under `.bld` and use the site colour tokens.
- WhatsApp links cannot carry pictures. On phones the share menu sends the drawing and text together; on computers the drawing is copied to the clipboard and the customer pastes it (Ctrl+V) into the chat that opens, or attaches the downloaded file if copying is blocked.
- Small/Medium/Large part sizes and the "over 21″ = 2 locks" rule are example values from the owner's brief; confirm them with the workshop.
- The old Custom Safes page (`/custom-safes`, simple size form) was removed at the owner's request; `/custom-safes` redirects permanently to `/design`, and the home page and product pages now link to the designer.
