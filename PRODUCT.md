# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Primary (wins when a decision must favour one group):** Karachi home buyers and shopkeepers/traders.
- Home buyers want a safe or almirah for jewellery, cash and documents. Shopkeepers want a heavy cash safe that resists burglary.
- They browse on Android phones over mobile data, prefer WhatsApp to forms, and often read Urdu or search in Roman Urdu ("tijori Karachi").
- Their job on the site: judge whether this workshop is trustworthy, see roughly what it makes, and start a conversation (WhatsApp, call or quote) about a size and price.

**Secondary:** offices, schools and hospitals buying staff lockers, file cabinets and office tables in bulk (want specs, quotations, lead times); contractors and interior designers needing custom dimensions and repeat supply.

## Product Purpose

The marketing, catalogue and lead-generation website for Pakistan Iron Safe Works (PISW), a Karachi safe manufacturer and shop. It exists because the business had no web presence. Success means:
- more enquiries (WhatsApp, call, quote form): the primary KPI, tracked as `click_whatsapp`, `click_call`, `submit_quote`, `click_directions`;
- visitors trusting the business enough to make contact or visit the showroom;
- ranking in Karachi local search (e.g. "safe manufacturer Karachi", "fireproof almirah Karachi", "staff locker Karachi").

## Positioning

Karachi's made-to-measure iron safe workshop: safes are welded and built on site in PISW's own Karachi workshop to the customer's exact dimensions, and customers can walk into the Aram Bagh showroom to inspect steel thickness, finish and locks before ordering. Tagline: **Securing What Matters Most.**

## Operating Context

- **Buying flow:** browse catalogue → WhatsApp/call with a product or size → price negotiation → delivery and placement. There is no cart or online payment on purpose: safes are heavy, high-value, often custom, and priced after enquiry ("Price on request").
- **Channels:** WhatsApp 0300 2224060 (quotes/WhatsApp); calls 0333 3814911; Facebook /pisw747; Google Business listing.
- **Showroom:** Furniture Market, Panjrapur Road, Arambagh Road, Aram Bagh, Karachi. Hours Mon–Sat 11:00 AM–8:00 PM, closed Sunday.
- **Delivery:** across Pakistan by arrangement; Karachi first.
- **Content management:** the owner edits products, categories, gallery, client logos, site settings and the brand "Designer" (colours, fonts) in Sanity Studio at `/studio`; JSON in `/content` is the fallback when Sanity is empty or unreachable.

## Capabilities and Constraints

- **Stack (fixed by AGENTS.md):** Next.js App Router + TypeScript + Tailwind CSS + next-intl; Sanity CMS; hosted on Vercel. shadcn/ui primitives allowed; no other UI kits.
- **Bilingual:** English (default, `/`) and Urdu (`/ur`, RTL, Noto Nastaliq Urdu). Every user-facing string lives in `messages/en.json` and `messages/ur.json`. Some inner-page body copy is still English-only on `/ur` (needs Urdu copy from the owner).
- **Mobile-first:** test at 360px first. Budget: LCP < 2.5 s on mobile 4G, ≤ 150 KB gzip JS per page, images via `next/image` (AVIF/WebP).
- **Primary actions on every page:** WhatsApp, Call, Request Quote; the sticky mobile action bar must stay.
- **Features:** catalogue with search and category filters, product pages, quote form (Zod, Pakistani phone format, honeypot), size customiser (H/W/D, shelves, lock), gallery, FAQ, blog, map, LocalBusiness/Product/FAQ JSON-LD.
- **Product range (confirmed categories):** heavy-duty iron safes; fire-resistant safes and fireproof almirahs; burglary-resistant safes and vaults (custom spec); staff/commercial lockers; file cabinets; office tables; other steel office furniture. The shop also sells imported digital/biometric safes (Sanity category `digital-imported-safes`).
- **Terminology:** "burglary-resistant" and "fire-resistant", never "-proof" claims without a stated rating; "almirah"; "tijori" (Urdu/Roman Urdu for safe).
- **Out of scope (v1):** cart, payments, user accounts, live chat bot, inventory sync.
- **Undecided / to confirm:** year established, owner name, delivery policy details, fire or burglary ratings for any product, email address.

## Brand Commitments

- **Name:** Pakistan Iron Safe Works (short: PISW). Domain `pakistanironsafeworks.com` in lowercase.
- **Voice:** plain, confident, short sentences; concrete over hype ("built to your exact dimensions", not "world-class solutions"); respectful Urdu ("aap" register). Copy seeds: "Built to Your Measure. Locked for Good." · "Tell us the size. We'll build it."
- **Personality:** solid, dependable, no-nonsense, craftsmanlike, quietly premium: a trusted local workshop, not flashy and not corporate-cold.
- **Owner-controlled brand:** colours, fonts, logo, favicon and share image can be changed by the owner in the Sanity "Designer" page; site code must keep reading those tokens rather than hard-coding them.
- **Assets:** logo and icon SVGs in `public/brand/`; placeholder drawings in `public/placeholders/` (to be replaced by real photos).

## Evidence on Hand

- **Confirmed and usable:** Google rating **4.1 from 15 reviews** (show as "4.1 on Google" linking to the listing); address, phones, hours, Facebook page; customer types named in the company profile (businesses, institutions, residential clients); client logos only as uploaded by the owner in `/studio` (the strip hides itself when empty).
- **Product photos (Sanity):** a mix. Some are renders or supplier/imported-brand pictures, not PISW's own work. Real workshop and product photos are still needed (shot list in ALL_IN_ONE_SPEC.md §02.8). Do not present non-PISW images as the company's own work.
- **Absent: do not fabricate.** No testimonials or review quotes, certifications, fire/burglary ratings, prices, years in business, awards, statistics, team names, or client names beyond owner-uploaded logos. Use the `{{PLACEHOLDER}}` pattern from docs and hide elements whose value is empty.

## Product Principles

1. **Truth before polish.** Every claim on the site must be a confirmed fact; when a fact is missing, hide the element rather than invent it.
2. **Contact is one tap away.** WhatsApp, Call and Quote are reachable from every view, especially on a phone.
3. **Built for the Karachi phone.** Design for Android on mobile data and for Urdu readers first; English desktop is the second case.
4. **Show the workshop, not a corporation.** The made-to-measure, walk-in-and-inspect workshop is the differentiator; lead with sizes, steel and locks, not slogans.
5. **The owner runs the content.** Products, photos and brand choices come from Sanity, so layouts must survive missing images, long names and empty sections.

## Accessibility & Inclusion

- WCAG 2.2 AA: contrast, visible focus rings, alt text, labelled controls, keyboard operable, 44px touch targets on main actions, `prefers-reduced-motion` respected.
- Urdu is a first-class language: RTL layout, Nastaliq line-height ≥ 1.9, Urdu headings not uppercased, letters never split apart in animations.
- Low-end Android on slow connections is a target device.
