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
