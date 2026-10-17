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
