# AGENTS.md — Rules for the AI agent (Pakistan Iron Safe Works website)

## Project
Marketing + catalogue + lead-generation website for a Karachi safe manufacturer/shop. Domain: pakistanironsafeworks.com. Specs live in /docs (read them first).

## Hard rules
1. **Never fabricate facts.** No invented certifications, fire-rating standards, prices, years in business, client lists, awards, reviews, team names or statistics. Use the placeholders in docs/10_OWNER_TODO.md (e.g. `{{YEAR_ESTABLISHED}}`) and render them gracefully (hide the element if the value is empty).
2. Only confirmed real facts: name, tagline, address, phone 0333 3814911, Facebook /pisw747, Google rating 4.1 from 15 reviews, product categories listed in docs/01.
3. Stack is fixed: Next.js (App Router) + TypeScript + Tailwind CSS + next-intl. No extra UI kits that change the look; shadcn/ui primitives allowed.
4. Mobile-first. Test at 360px width first. Most visitors are on Android phones on mobile data.
5. English only (Urdu was removed on 2026-12-12 at the owner's request; old `/ur` links redirect to the English page). Every user-facing string lives in `messages/en.json`.
6. Performance budget: LCP < 2.5s on mobile 4G, total JS per page < 150 KB gzip, all images via `next/image` with width/height, AVIF/WebP.
7. Accessibility: WCAG 2.2 AA — contrast, focus rings, alt text, labels, keyboard operable, `prefers-reduced-motion` respected.
8. Primary conversion actions on every page: WhatsApp, Call, Request Quote. Keep the sticky mobile action bar.
9. Keep components small, typed, and documented; no `any`. Run `npm run lint && npm run typecheck && npm run build` before declaring a phase done.
10. Do not commit secrets. Use `.env.local` and keep `.env.example` updated.

## Workflow
- Work phase by phase per docs/08_IMPLEMENTATION_PLAN.md. At the end of each phase: report what changed, how to run it, and what's next; then wait.
- If a spec is ambiguous, choose the simplest option consistent with docs and note the assumption in `docs/DECISIONS.md`.

## Code style
- Functional React components, server components by default, client components only where interactivity is needed.
- Tailwind with design tokens from docs/03 defined in `tailwind.config.ts` / CSS variables; no hard-coded hex in components.
- Content in `/content` (JSON/MDX), not hard-coded in JSX.
