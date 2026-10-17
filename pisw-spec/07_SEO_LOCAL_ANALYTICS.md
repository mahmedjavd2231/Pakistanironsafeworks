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
