import { DownloadButton } from "../components/Buttons";
import { Container } from "../components/layout";
import { MACOS_LINE } from "../lib/product";

export function Closing() {
  return (
    <section className="border-b border-white/6 py-20 text-center md:py-28">
      <Container className="flex flex-col items-center">
        <h2 className="text-3xl font-semibold tracking-[-0.02em] md:text-5xl">Your battery, in more detail.</h2>
        <div className="mt-8 flex flex-col items-center gap-3">
          <DownloadButton />
          <p className="text-sm text-muted-foreground">{MACOS_LINE}</p>
        </div>
      </Container>
    </section>
  );
}
