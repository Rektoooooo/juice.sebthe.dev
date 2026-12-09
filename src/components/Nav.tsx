import icon from "../assets/icon.png";
import { DOWNLOAD_URL } from "../lib/product";
import { Container } from "./layout";

const LINKS = [
  { label: "Features", href: "#features" },
  { label: "Menu bar", href: "#menu-bar" },
  { label: "Privacy", href: "#privacy" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-30 border-b border-white/6 bg-background/70 backdrop-blur-xl">
      <Container className="flex h-14 items-center justify-between">
        <a
          href="#top"
          className="flex items-center gap-2.5 text-[15px] font-semibold"
          aria-label="Juice, back to the top"
        >
          <img src={icon} alt="" width={28} height={28} className="size-7" />
          Juice
        </a>
        <nav aria-label="Main" className="flex items-center gap-6 text-sm">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="hidden text-ink/70 transition-colors hover:text-ink sm:block">
              {l.label}
            </a>
          ))}
          <a
            href={DOWNLOAD_URL}
            download
            className="inline-flex h-8 items-center rounded-full bg-ink px-3.5 font-medium text-black transition-colors hover:bg-white"
          >
            Download
          </a>
        </nav>
      </Container>
    </header>
  );
}
