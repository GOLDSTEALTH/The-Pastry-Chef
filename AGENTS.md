<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# AGENTS.md — Safeena: The Pastry Chef

## Stack & Project Map
- **Stack:** Next.js 16.5 (App Router, `src/`, Turbopack, `cacheComponents`, `partialPrefetching`), React 19, TypeScript (strict), Tailwind CSS v4, `lucide-react`.
- **Core Files:** Fonts & pre-paint theme init in `src/app/layout.tsx`; all `cream`/`noir` theme tokens and scroll rules in `src/app/globals.css`; editorial photography in `public/images/` via `next/image`.
- **Product:** Luxury editorial patisserie showcase, bespoke commissions, and weekly open-kitchen tasting tour.

## Non-Negotiable Brand & UI Invariants
- **Stacked Wordmark:** Every brand lockup MUST stack `SAFEENA` (small, uppercase, wide-tracked geometric sans) centered directly above `The Pastry Chef` (prominent editorial serif). Reuse `src/components/BrandWordmark.tsx` outside the Hero/Navbar morph.
- **Hero → Navbar Morph:** `src/components/Navbar.tsx` animates the single unified wordmark from `[data-hero-top-anchor]` and `[data-hero-bottom-anchor]` in `src/components/Hero.tsx` using `--hero-p`, `--hero-content-opacity`, and `--hero-frame-opacity`. Never break those anchors or render a duplicate hero title.
- **Theme Parity:** Support both `data-theme="cream"` (light) and `data-theme="noir"` (dark) using CSS variables from `src/app/globals.css`—avoid hardcoded light/dark surface colors except intentional photo scrim overlays.
- **Visual Restraint:** Preserve generous whitespace, `1px` hairline borders, and editorial typography. Never add cartoonish bakery icons, loud gradients, or invented menu flavors/prices unless explicitly provided.

## Token-Efficiency & Execution Rules
1. **Excluded Paths:** Never scan, list, or read `.next/`, `out/`, `package-lock.json`, `public/` binaries, `*.xml` Repomix dumps, or `node_modules/`—**except** targeted reads in `node_modules/next/dist/docs/` when verifying Next.js 16.5 APIs.
2. **Targeted Reads Only:** Locate symbols with search first, then read only the exact line ranges needed. Never read untouched files in full.
3. **Strict Edit Scope:** Modify only the files required for the request. Never reformat, rename, or refactor unrelated components or rewrite `AGENTS.md`.
4. **React 19 & Next.js 16 Hygiene:** Keep Server Components by default (`"use client"` only for interactive/DOM components) and avoid synchronous `setState` inside `useEffect` so `eslint-config-next` stays clean.
5. **Batch Verification Once:** Plan cleanly, apply edits, and verify a single time at the end:
   - Multi-file, TypeScript, or logic changes: run `npm run lint && npx tsc --noEmit && npm run build` once.
   - Single-file CSS or copy tweaks: skip full production builds unless requested.
6. **No Unapproved Packages:** Build with Tailwind CSS v4 and `lucide-react` first; ask before installing dependencies.
7. **Concise Output:** End each turn with only modified file paths, 1-line change bullets, and pass/fail check results. No verbose walkthroughs unless asked.