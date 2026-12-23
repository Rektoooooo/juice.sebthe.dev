/** What Juice is, in one place. The DMG is hosted in public/ and appears with the first release. */
export const DOWNLOAD_URL = "/Juice.dmg";
/** The newest release in public/appcast.xml, read at build time (vite.config.ts). */
declare const __JUICE_VERSION__: string;
export const VERSION = __JUICE_VERSION__;
export const REQUIREMENTS = "macOS 26 or later · Apple silicon";
export const PERSONAL_SITE = "https://sebthe.dev";
export const X_PROFILE = "https://x.com/Rektoooooo";
export const YEAR = 2026;
export const AUTHOR = "Sebastian Kucera";

export function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}
