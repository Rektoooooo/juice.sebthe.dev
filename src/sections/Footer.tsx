import icon from "../assets/icon.png";
import { Container } from "../components/layout";
import { AUTHOR, PERSONAL_SITE, YEAR } from "../lib/product";

export function Footer() {
  return (
    <footer>
      <Container className="flex flex-col items-start justify-between gap-4 py-10 text-sm text-muted-foreground sm:flex-row sm:items-center">
        <a href="#top" className="flex items-center gap-2.5 font-medium text-ink" aria-label="Juice, back to the top">
          <img src={icon} alt="" width={24} height={24} className="size-6" />
          Juice
        </a>
        <p>
          © {YEAR} {AUTHOR} ·{" "}
          <a
            href={PERSONAL_SITE}
            target="_blank"
            rel="noopener"
            className="text-ink/90 transition-colors hover:text-ink/55"
          >
            sebkucera.dev
          </a>
        </p>
      </Container>
    </footer>
  );
}
