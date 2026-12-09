// Usage: node scripts/og-image.mjs
// Composes the 1200x630 link preview (public/og-image.png): the app icon and tagline beside the panel.
import sharp from "sharp";

const W = 1200;
const H = 630;
const icon = await sharp("raw/icon-1024.png").resize(200, 200).png().toBuffer();
// The panel is tall: show its top, bleeding off the bottom edge.
const panelW = 440;
const panelTop = 50;
const panel = await sharp("src/assets/panel-dark.png")
  .resize({ width: panelW })
  .extract({ left: 0, top: 0, width: panelW, height: H - panelTop })
  .png()
  .toBuffer();

const bg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <radialGradient id="g" cx="0.2" cy="0" r="0.9"><stop offset="0" stop-color="#30d158" stop-opacity="0.22"/><stop offset="1" stop-color="#09090b" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="#09090b"/><rect width="${W}" height="${H}" fill="url(#g)"/>
  <text x="90" y="425" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="96" font-weight="700" fill="#f2f2f7" letter-spacing="-3">Juice</text>
  <text x="92" y="487" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="36" fill="#a1a1a6">Your battery, in more detail.</text>
</svg>`);

await sharp(bg)
  .composite([
    { input: icon, left: 90, top: 110 },
    { input: panel, left: W - panelW - 90, top: panelTop },
  ])
  .png({ compressionLevel: 9 })
  .toFile("public/og-image.png");
console.log("public/og-image.png");
