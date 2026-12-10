import { readFileSync } from "node:fs";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// The version on the page is the newest release in the Sparkle feed, which
// Juice's `tools/release.sh publish` rewrites: publishing a release updates it.
const feed = readFileSync(new URL("./public/appcast.xml", import.meta.url), "utf8");
const versions = [...feed.matchAll(/<sparkle:shortVersionString>([^<]+)</g)].map((m) => m[1].trim());
const newer = (a: string, b: string) => {
  const [x, y] = [a, b].map((v) => v.split(".").map(Number));
  for (let i = 0; i < Math.max(x.length, y.length); i++) {
    if ((x[i] ?? 0) !== (y[i] ?? 0)) return (x[i] ?? 0) > (y[i] ?? 0);
  }
  return false;
};
const version = versions.reduce<string | undefined>((best, v) => (!best || newer(v, best) ? v : best), undefined);
if (!version) throw new Error("public/appcast.xml lists no <sparkle:shortVersionString>");

export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: { __JUICE_VERSION__: JSON.stringify(version) },
});
