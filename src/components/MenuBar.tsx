import { Wifi } from "lucide-react";
import { useEffect, useState } from "react";
import icon from "../assets/icon.png";
import { DOWNLOAD_URL } from "../lib/product";
import { BatteryGlyph } from "./BatteryGlyph";

const MENUS = [
  { label: "Icon", href: "#icon" },
  { label: "Power", href: "#power" },
  { label: "Apps", href: "#apps" },
  { label: "Chart", href: "#chart" },
  { label: "Privacy", href: "#privacy" },
];

function clock(now: Date) {
  const day = now.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
  const time = now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  return `${day}  ${time}`;
}

/**
 * The site's navigation is a Mac menu bar, because that is where Juice lives: the app's menus
 * on the left, and on the right its battery item, held open, with the panel hanging from it.
 */
export function MenuBar() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 20_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-paper/72 font-system text-[13px] backdrop-blur-xl backdrop-saturate-150">
      <div className="wrap flex h-9 items-center justify-between">
        <nav aria-label="Main" className="flex items-center gap-1">
          <a
            href="#top"
            aria-label="Juice, back to the top"
            className="-ml-2 flex h-6 items-center gap-2 rounded-[5px] px-2 font-bold hover:bg-ink/8"
          >
            <img src={icon} alt="" width={16} height={16} className="size-4" />
            Juice
          </a>
          {MENUS.map((m) => (
            <a
              key={m.href}
              href={m.href}
              className="hidden h-6 items-center rounded-[5px] px-2.5 hover:bg-ink/8 md:flex"
            >
              {m.label}
            </a>
          ))}
          <a href={DOWNLOAD_URL} download className="flex h-6 items-center rounded-[5px] px-2.5 hover:bg-ink/8">
            Download
          </a>
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          <Wifi aria-hidden className="hidden size-[15px] sm:block" strokeWidth={2.4} />
          <a
            href="#icon"
            aria-label="Juice in the menu bar, at 80 percent"
            className="flex h-6 items-center rounded-[6px] bg-ink/12 px-2"
          >
            <BatteryGlyph percent={80} />
          </a>
          <time className="hidden w-[112px] text-right font-medium whitespace-pre tabular-nums sm:block">
            {clock(now)}
          </time>
        </div>
      </div>
    </header>
  );
}
