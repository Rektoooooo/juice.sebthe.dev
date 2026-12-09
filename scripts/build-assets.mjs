// Usage: node scripts/build-assets.mjs
// Rebuilds the favicon and apple-touch-icon in public/ from raw/icon-1024.png.
import sharp from "sharp";

await sharp("raw/icon-1024.png").resize(64, 64).png().toFile("public/favicon.png");
await sharp("raw/icon-1024.png").resize(180, 180).png().toFile("public/apple-touch-icon.png");
console.log("public/favicon.png, public/apple-touch-icon.png");
