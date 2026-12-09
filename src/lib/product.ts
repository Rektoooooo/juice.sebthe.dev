/** What Juice is, in one place. The DMG is hosted in public/ and appears with the first release. */
export const DOWNLOAD_URL = "/Juice.dmg";
export const VERSION = "1.0";
export const REQUIREMENTS = "macOS 26 or later · Apple silicon";
export const PERSONAL_SITE = "https://sebkucera.dev";
export const YEAR = 2026;
export const AUTHOR = "Sebastian Kucera";

export function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}
