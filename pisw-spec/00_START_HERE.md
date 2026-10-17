# Pakistan Iron Safe Works — Website Build Pack

Domain: **pakistanironsafeworks.com** · Business: manufacturer + shop of iron/steel safes, vaults, lockers and office steel furniture · Karachi, Pakistan

This folder is a complete spec for an AI coding IDE (Cursor, Windsurf, Claude Code, Copilot Agent, Lovable, Bolt, v0, Replit Agent, etc.) to build the entire website.

## Files (read in this order)

| # | File | Purpose |
|---|------|---------|
| 00 | START_HERE.md | How to use this pack + the master prompt |
| 01 | 01_BUSINESS_AND_PRD.md | Facts about the business, goals, audience, scope |
| 02 | 02_BRAND_IDENTITY.md | Name, voice, logo direction, colors, type, imagery |
| 03 | 03_DESIGN_SYSTEM_UI.md | Design tokens, components, layouts, motion, a11y |
| 04 | 04_SITEMAP_AND_CONTENT.md | Every page, section by section, with final copy (EN + Urdu) |
| 05 | 05_FEATURES_SPEC.md | Functional features with acceptance criteria |
| 06 | 06_TECH_ARCHITECTURE.md | Stack, folder structure, data models, API, env vars |
| 07 | 07_SEO_LOCAL_ANALYTICS.md | SEO, schema.org, Google Business, analytics |
| 08 | 08_IMPLEMENTATION_PLAN.md | Phased build plan with copy-paste prompts per phase |
| 09 | 09_DEPLOY_AND_LAUNCH.md | Domain, hosting, DNS, launch QA checklist |
| 10 | 10_OWNER_TODO.md | Things only the owner can supply (photos, prices, WhatsApp, etc.) |
| — | data/products.seed.json | Seed catalogue (structure ready, specs/prices to fill) |
| — | AGENTS.md | Persistent rules for the AI agent (copy to project root; also works as CLAUDE.md / .cursorrules) |

## How to use

1. Create an empty project folder. Copy this whole pack into `/docs` and copy `AGENTS.md` to the project root (rename to `CLAUDE.md` or `.cursorrules` if your IDE needs it).
2. Paste the **Master Prompt** below into your IDE's agent chat.
3. Let it execute **Phase 0 → Phase 8** from `08_IMPLEMENTATION_PLAN.md`, one phase at a time. Each phase has its own prompt and acceptance checks. Review and run the site after each phase.
4. Fill in `10_OWNER_TODO.md` items (real photos, confirmed WhatsApp number, product specs) — the site is built to work with placeholders until then.

## Master Prompt (paste this)

```
You are a senior full-stack engineer and designer. Build the complete website for
"Pakistan Iron Safe Works" (pakistanironsafeworks.com), a Karachi manufacturer and
shop of iron safes, vaults, lockers and steel office furniture.

The full specification is in /docs. Read ALL files in /docs in numeric order before
writing code, plus /docs/data/products.seed.json and /AGENTS.md.

Rules:
- Follow 06_TECH_ARCHITECTURE.md for the stack and folder structure exactly.
- Follow 02 and 03 for brand and design tokens; do not invent a different look.
- Use the copy in 04 verbatim where provided. Never invent certifications, fire
  ratings, prices, awards, client names or review text. Anything unknown must use
  the placeholders defined in 10_OWNER_TODO.md.
- Execute 08_IMPLEMENTATION_PLAN.md phase by phase. After each phase: run
  type-check, lint and build, fix errors, then summarize what was done and stop for
  my confirmation before the next phase.
- The site must be mobile-first, bilingual (English default + Urdu RTL), fast
  (Lighthouse ≥ 90 on mobile) and conversion-focused: every page pushes the visitor
  to WhatsApp / call / quote request.

Start with Phase 0 now.
```

## Important notes on the source material

- The company profile (.docx) contained text only; **no photos were embedded**. All imagery is therefore specified as placeholders with a shot list (see `02_BRAND_IDENTITY.md` §8 and `10_OWNER_TODO.md`).
- The Google listing shows hours "Opens 11 am", closed Sunday. The closing time and exact days are not shown, so they are marked **to confirm**.
- The listing phone `0333 3814911` is assumed to be WhatsApp-enabled — **confirm**.
