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
