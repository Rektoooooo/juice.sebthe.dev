import { Lock } from "lucide-react";
import { Container } from "../components/layout";

const REQUIREMENTS = [
  ["macOS", "26 or later"],
  ["Mac", "Apple silicon"],
  ["Price", "Free"],
  ["Version", "1.0"],
] as const;

export function Privacy() {
  return (
    <section id="privacy" className="border-b border-white/6 py-20 md:py-28">
      <Container className="grid gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <span className="flex size-10 items-center justify-center rounded-xl bg-brand/12 text-brand">
            <Lock aria-hidden className="size-5" strokeWidth={1.75} />
          </span>
          <h2 className="mt-5 text-3xl font-semibold tracking-[-0.02em] md:text-5xl">Nothing leaves your Mac.</h2>
          <p className="mt-5 max-w-md text-lg leading-7 text-muted-foreground">
            No accounts, no analytics. The only thing Juice ever contacts is this site, to check for updates.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-medium tracking-[0.04em] text-muted-foreground uppercase">Requirements</h2>
          <dl className="mt-4 divide-y divide-white/6 border-y border-white/6">
            {REQUIREMENTS.map(([k, v]) => (
              <div key={k} className="flex items-center justify-between py-4 text-[17px]">
                <dt className="text-muted-foreground">{k}</dt>
                <dd className="font-medium">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}
