# juice.sebthe.dev

Landing page for Juice, a macOS menu bar battery app. Live at https://juice.sebthe.dev (GitHub Pages). The app's source is a separate private repo, `~/Developer/Juice`; this repo is public.

## Build / run / test
- `npm install` (CI uses `npm ci`), then `npm run dev` for the Vite dev server.
- `npm run build` runs `tsc -b && vite build` into `dist/` (git-ignored). This is what CI runs. `npm run preview` serves it.
- `npm run typecheck`, `npm run format:check` (Prettier on `src` and `scripts`), `npm run format` to fix.
- `npm run assets` rebuilds `public/favicon.png` and `public/apple-touch-icon.png` from `raw/icon-1024.png`.
- `npm run og` rebuilds `public/og-image.png` (1200×630); it needs a local Chrome through playwright-core.
- No test suite. Before calling a change done: `npm run build` and `npm run format:check`, then look at the page.

## Stack and skills
Vite 8, React 19, TypeScript 7, Tailwind CSS 4 (`@tailwindcss/vite`), Geist via Fontsource, lucide-react. One column of sections in `src/sections`, shared pieces in `src/components`, constants (download URL, requirements) in `src/lib/product.ts`; the version shown is the newest one in `public/appcast.xml`, read at build time in `vite.config.ts`, images in `src/assets`. `public/` holds static files plus the DMG, the Sparkle feed and the update archives.
Skills: `frontend-design`, `vercel-react-best-practices`, `web-design-guidelines`, `visual-verify`; `seo` and the `seo-*` skills for marketing work.

## Deploy
`.github/workflows/deploy.yml` runs on every push to `main` (and manual dispatch): `npm ci`, `npm run build`, then publishes `dist/` to GitHub Pages. Juice's `tools/release.sh publish <version>` copies the Sparkle zip, the DMG and `appcast.xml` into `public/` and commits them here, so pushing that commit ships the update to every installed copy. Pushing to `main` needs the owner's OK.

## Gotchas
- Never hand-edit `public/appcast.xml`, `public/Juice.dmg` or `public/updates/*`: `release.sh` writes them, and the feed carries Sparkle signatures for the zips.
- Never rename or move `public/appcast.xml` or `public/updates/`: installed apps read `https://juice.sebthe.dev/appcast.xml`, and the feed's enclosures point at `/updates/Juice-<v>.zip`. The Download button links `/Juice.dmg` (`DOWNLOAD_URL`); keep that path stable too.
- The panel and Settings images in `src/assets` are real captures of the app: replace them with new captures, never mockups.
- The menu bar glyph, power flow and chart are drawn in code; `scripts/og-image.mjs` mirrors `BatteryGlyph.tsx`, so update both together and rerun `npm run og` instead of editing the PNG.
- `.dev` is HSTS-preloaded: check the live site over https in a real browser; curl passing is not proof.
