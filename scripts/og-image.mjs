// Usage: node scripts/og-image.mjs
// Draws the 1200x630 link preview (public/og-image.png) in the page's own language: paper, a Mac
// menu bar with Juice's battery item held open, and the real panel hanging from it. The image is
// an HTML page set in Geist and photographed with a local Chrome (playwright-core), then
// compressed with sharp. Nothing is fetched: fonts and images are inlined from the repo.
import { readFileSync } from "node:fs";
import { chromium } from "playwright-core";
import sharp from "sharp";

const W = 1200;
const H = 630;
const uri = (path, type) => `data:${type};base64,${readFileSync(path).toString("base64")}`;
const geist = uri("node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2", "font/woff2");
const mono = uri("node_modules/@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2", "font/woff2");
const icon = uri("raw/icon-1024.png", "image/png");
const panel = uri("src/assets/panel-dark.png", "image/png");

// The menu bar glyph at 80 %, as src/components/BatteryGlyph.tsx draws it.
const glyph = `<svg viewBox="0 0 25.5 12" class="glyph">
  <defs>
    <mask id="m" maskUnits="userSpaceOnUse" x="0" y="0" width="23" height="12">
      <rect width="23" height="12" fill="white"/>
      <text x="11.5" y="9.72" text-anchor="middle" font-family="-apple-system, 'SF Pro Text', 'Geist', sans-serif" font-weight="700" font-size="9.5" fill="black">80</text>
    </mask>
    <clipPath id="b"><rect width="23" height="12" rx="3.5"/></clipPath>
  </defs>
  <g mask="url(#m)" clip-path="url(#b)">
    <rect width="23" height="12" fill="currentColor" fill-opacity="0.55"/>
    <rect width="18.4" height="12" fill="currentColor"/>
  </g>
  <path d="M24 4a1.5 1.5 0 0 1 1.5 1.5v1A1.5 1.5 0 0 1 24 8z" fill="currentColor" fill-opacity="0.64"/>
</svg>`;

const html = `<!doctype html><meta charset="utf-8"><style>
  @font-face { font-family: Geist; src: url(${geist}) format("woff2"); font-weight: 100 900; }
  @font-face { font-family: "Geist Mono"; src: url(${mono}) format("woff2"); font-weight: 100 900; }
  * { box-sizing: border-box; margin: 0; }
  body { width: ${W}px; height: ${H}px; overflow: hidden; position: relative; background: #f2f2ee; color: #101012;
    font-family: Geist, sans-serif; -webkit-font-smoothing: antialiased; font-feature-settings: "ss01"; }
  .bar { position: absolute; inset: 0 0 auto 0; height: 60px; padding: 0 64px; display: flex; align-items: center;
    justify-content: space-between; background: rgb(255 255 255 / 0.55); border-bottom: 1.5px solid rgb(16 16 18 / 0.12);
    font-size: 23px; font-weight: 500; }
  .bar .left, .bar .right { display: flex; align-items: center; gap: 30px; }
  .bar .app { display: flex; align-items: center; gap: 12px; font-weight: 700; }
  .bar .app img { width: 30px; height: 30px; }
  .bar .menu { color: rgb(16 16 18 / 0.78); }
  .bar .item { display: flex; align-items: center; height: 42px; padding: 0 14px; border-radius: 10px; background: rgb(16 16 18 / 0.13); }
  .glyph { height: 22px; width: auto; display: block; }
  .bar .clock { font-variant-numeric: tabular-nums; }
  .copy { position: absolute; left: 64px; top: 154px; }
  h1 { font-size: 188px; line-height: 0.9; font-weight: 650; letter-spacing: -0.055em; margin-left: -8px; }
  .tag { margin-top: 34px; font-size: 62px; line-height: 1.02; font-weight: 600; letter-spacing: -0.04em; }
  .tag span { color: rgb(16 16 18 / 0.38); }
  .note { position: absolute; left: 66px; bottom: 44px; font-family: "Geist Mono", monospace; font-size: 19px;
    letter-spacing: 0.03em; text-transform: uppercase; color: #55555a; }
  /* The panel is 772 px wide with a 46 px shadow margin; it hangs from the battery item and runs off the bottom. */
  .panel { position: absolute; right: 26px; top: 34px; width: 470px; }
</style>
<div class="copy">
  <h1>Juice</h1>
  <p class="tag">The battery icon,<br><span>opened up.</span></p>
</div>
<p class="note">Free · macOS 26 or later · Apple silicon</p>
<img class="panel" src="${panel}" alt="">
<div class="bar">
  <div class="left"><span class="app"><img src="${icon}" alt="">Juice</span><span class="menu">Icon</span><span class="menu">Power</span><span class="menu">Apps</span><span class="menu">Chart</span></div>
  <div class="right"><span class="item">${glyph}</span><span class="clock">Wed 9 Dec&nbsp; 9:41</span></div>
</div>`;

// Any Chrome will do: the installed one first, then Playwright's own if it has been downloaded.
const browser = await chromium.launch({ channel: "chrome" }).catch(() => chromium.launch());
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
await page.setContent(html, { waitUntil: "load" });
await page.evaluate(() => document.fonts.ready);
const shot = await page.screenshot({ type: "png" });
await browser.close();

await sharp(shot).png({ compressionLevel: 9 }).toFile("public/og-image.png");
console.log("public/og-image.png");
