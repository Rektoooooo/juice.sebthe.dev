# Juice website

The landing page for Juice, a macOS menu bar battery app. Served at **https://juice.sebthe.dev** from GitHub Pages
(`public/CNAME`, `.github/workflows/deploy.yml`).

Vite, React 19, TypeScript, Tailwind CSS v4, Geist via Fontsource. The page is one column of sections in `src/sections`
(Hero, Icon, Flow, Apps, Chart, Rest, Closing); the menu bar glyph, power flow, app list and chart are redrawn from the
app's own measurements, the panel and Settings window are real captures in `src/assets`.

```bash
npm install
npm run dev        # develop
npm run build      # type-check and write dist/
npm run assets     # favicon and apple-touch-icon from raw/icon-1024.png
npm run og         # public/og-image.png (1200x630)
```

Downloads: a release adds `public/Juice.dmg` (the Download button links `/Juice.dmg`) and `public/appcast.xml`
(Sparkle feed). Neither exists until the first release.
