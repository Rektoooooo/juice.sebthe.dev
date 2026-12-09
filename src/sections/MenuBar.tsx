import { Search, Wifi } from "lucide-react";
import { BatteryGlyph } from "../components/BatteryGlyph";
import { Container } from "../components/layout";

/** A menu bar strip in the system's light or dark look, with the battery item where Apple's sits. */
function Strip({ tone, label }: { tone: "dark" | "light"; label: string }) {
  const dark = tone === "dark";
  return (
    <figure>
      <div
        className={
          "flex h-9 items-center justify-end gap-4 rounded-xl px-4 font-system text-[13px] font-medium ring-1 ring-inset " +
          (dark ? "bg-[#2b2b30] text-white ring-white/10" : "bg-[#e9e9ee] text-black ring-black/5")
        }
      >
        <Wifi aria-hidden className="size-[15px]" strokeWidth={2.25} />
        <Search aria-hidden className="size-[14px]" strokeWidth={2.5} />
        <span className="flex items-center gap-1.5">
          <span>80%</span>
          <BatteryGlyph level={0.8} />
        </span>
        <span className="hidden sm:inline">Wed 9 Dec 9:41</span>
      </div>
      <figcaption className="mt-3 text-center text-sm text-muted-foreground">{label}</figcaption>
    </figure>
  );
}

export function MenuBar() {
  return (
    <section id="menu-bar" className="border-b border-white/6 py-20 md:py-28">
      <Container className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div>
          <h2 className="text-3xl font-semibold tracking-[-0.02em] md:text-5xl">Looks like the one you know.</h2>
          <p className="mt-5 max-w-md text-lg leading-7 text-muted-foreground">
            Juice takes the place of Apple's battery item and draws it the same way. Nothing new to learn, and one click
            away from far more detail.
          </p>
          <p className="mt-4 max-w-md text-[15px] leading-6 text-muted-foreground">
            Optionally show the time left next to the icon, like 1:54.
          </p>
        </div>
        <div className="flex flex-col gap-8">
          <Strip tone="dark" label="Dark menu bar" />
          <Strip tone="light" label="Light menu bar" />
        </div>
      </Container>
    </section>
  );
}
