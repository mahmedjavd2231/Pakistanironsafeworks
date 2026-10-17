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
