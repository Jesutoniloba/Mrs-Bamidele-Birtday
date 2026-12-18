<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Tolu Birthday

Single-package Next.js 16 App Router site (React 19, Tailwind CSS 4, Supabase-ready). No monorepo, no test suite.

## Commands
- `npm run dev` - dev server at http://localhost:3000
- `npm run build` / `npm start` - production build and serve
- `npm run lint` - ESLint (flat config) across the repo; one file: `npx eslint src/app/page.tsx`
- `npx tsc --noEmit` - typecheck (no npm script)
- There is no test script. Verify with `npm run lint` and `npx tsc --noEmit`; don't claim tests pass.

## Known blockers
- `.env.local` exists (gitignored); check that all required values are filled before relying on Supabase features. `.env.example` documents every variable. The service role key is server-only and powers the wishes inbox and memory uploads. Deploys need the same variables plus a real `NEXT_PUBLIC_SITE_URL` so share-preview links resolve outside localhost.
- Supabase schema is applied by hand in the dashboard SQL editor (`supabase/config.toml` is absent, so `supabase db push` is not linked). The wishes inbox needs `20261212000000_create_wishes.sql`; viewer photo uploads on `/memories` need `20261212010000_create_memories.sql` (creates the `memories` table and the public `memory-photos` bucket). Without the memories migration the curated deck still renders, but uploads fail with a setup message.
- `src/components/landing/Hero.tsx`, `src/components/landing/Countdown.tsx`, and `src/lib/countdown.ts` were restored after a NUL-byte corruption and then extended. `src/app/page.tsx` renders `Hero` with `photoSrc="/images/tolu.jpg"`; replace that file with a different portrait to change the hero image.

## Architecture
- App Router code is in `src/app`; `@/*` maps to `src/*`. `src/app/layout.tsx` owns fonts/metadata plus the shared `SiteHeader`/`SiteFooter` (pages should not repeat them), `src/app/page.tsx` is the landing page, `src/app/memories/page.tsx` is the photo gallery, and components live in `src/components/{landing,memories,site}/`.
- `src/lib/countdown.ts` owns the birthday date (`2026-12-15T00:00:00+01:00`), `getCountdown()`, and the Lagos-aware `getBirthdayState()` (`before`/`today`/`after`). `Hero` and `Countdown` use client effects to pick up the state without hydration mismatches.
- Share assets: `src/app/opengraph-image.tsx` generates the OG image, `src/app/icon.svg` is the favicon, and `metadataBase` comes from `NEXT_PUBLIC_SITE_URL` (localhost fallback). There is no `favicon.ico`.
- Tailwind 4 is CSS-first: design tokens are declared in `src/app/globals.css` under `@theme inline` (e.g. `--color-berry`, `--color-gold`) and used as classes like `bg-berry`, `text-muted`, `font-display`. Custom base element styles (`body`, `a`, `button`, `::selection`) must stay inside `@layer base` — unlayered rules beat Tailwind utilities and will silently override classes like `text-background` on a `bg-berry` button. There is no `tailwind.config.*` or PostCSS config; Turbopack loads Tailwind via the `@tailwindcss/turbopack` rule in `next.config.ts`. Add new colors/fonts to `@theme inline`, not a JS config.
- Fonts are Cormorant Garamond (display) and Outfit (sans), loaded with `next/font/google` in the root layout.
- `next.config.ts` enables `cacheComponents` + `partialPrefetching`. Data fetching is dynamic by default; opt into caching with `use cache`/`cacheLife`/`cacheTag`, and don't add `runtime` route config or `experimental.ppr`. Components that call `cookies()` or `headers()` (including the server Supabase client) need a `<Suspense>` boundary. See `node_modules/next/dist/docs/app/getting-started/caching.md`.
- Supabase: browser client in `src/lib/supabase/client.ts`, server client in `src/lib/supabase/server.ts` (awaits `cookies()`), and a service-role client in `src/lib/supabase/admin.ts` for server actions. DB row types in `src/types/db.ts` are hand-maintained, not generated. SQL migrations live in `supabase/migrations/` and are pasted into the dashboard SQL editor.
- Memories uploads: `src/app/actions/memories.ts` validates the file, writes it to the public `memory-photos` bucket, and inserts a row in `memories`; `src/lib/memories-server.ts` merges those rows after `MEMORY_PHOTOS` for the deck. Server components read with the service role, so the page wraps the fetch in `<Suspense>`. Don't add `revalidatePath` after upload — it refreshes the page and drops the optimistically appended photo.
- `SUPABASE_SERVICE_ROLE_KEY` and `CELEBRANT_USER_ID` are server-only; never expose them through `NEXT_PUBLIC_*`. There is no `middleware.ts` yet, so Supabase session refresh is not wired up.
- `pictures/` contains the source photos and is not served publicly. `public/images/tolu.jpg` is the hero portrait, `public/images/memories/memory-01..13.jpg` feed the gallery (manifest in `src/lib/memories.ts`), and `public/` still holds unused create-next-app SVGs. When swapping a photo, update both the file and the manifest dimensions if the aspect ratio changes.
