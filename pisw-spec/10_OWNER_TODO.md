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
