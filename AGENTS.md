# AGENTS.md — Rules for Pakistan Iron Safe Works Website

## Project
Marketing + catalogue + lead-generation website for Pakistan Iron Safe Works (PISW), a Karachi safe manufacturer and shop.
Domain: pakistanironsafeworks.com.

## Hard Rules
1. **Never fabricate facts:** No invented certifications, fire-rating standards, prices, years in business, client lists, awards, reviews, team names or statistics. Use the placeholders in `ALL_IN_ONE_SPEC.md` / `10_OWNER_TODO` (e.g. `{{YEAR_ESTABLISHED}}`) and render them gracefully (hide the element if the value is empty).
2. **Only confirmed real facts:** Name (Pakistan Iron Safe Works), tagline (Securing What Matters Most), address (Furniture Market, Panjrapur Road, Arambagh Road, Aram Bagh, Karachi), phone (0333 3814911), Facebook (/pisw747), Google rating (4.1 from 15 reviews), confirmed categories.
3. **Fixed Stack:** Next.js 15 (App Router, TypeScript strict) + Tailwind CSS + next-intl. No third-party design systems that alter the custom industrial look.
4. **Mobile-first:** Test at 360px width first. Android mobile data users are primary.
5. **Bilingual:** English (default, `/`) and Urdu (`/ur`, RTL). Every user-facing string lives in `messages/en.json` and `messages/ur.json`.
6. **Performance budget:** LCP < 2.5s on mobile 4G, all images via `next/image` with dimensions, WebP/AVIF.
7. **Accessibility:** WCAG 2.2 AA — contrast (≥ 4.5:1), focus rings, alt text, labels, keyboard operable, `prefers-reduced-motion` respected.
8. **Primary conversion actions on every page:** WhatsApp, Call, Request Quote. Keep the sticky mobile action bar.
9. **Zero warnings/errors:** Run `npm run lint && npm run typecheck && npm run build` before declaring a phase done.
10. **Security & Secrets:** Do not commit secrets. Use `.env.local` and keep `.env.example` updated.

## Workflow
- Work phase by phase per implementation plan.
- At the end of each phase: verify typecheck, build, and responsive preview.
