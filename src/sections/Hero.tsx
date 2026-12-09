import icon from "../assets/icon.png";
import panel from "../assets/panel-dark.png";
import { DownloadButton } from "../components/Buttons";
import { Container } from "../components/layout";
import { MACOS_LINE, VERSION } from "../lib/product";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-white/6">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[640px] bg-[radial-gradient(60%_60%_at_50%_0%,rgba(48,209,88,0.16),transparent_70%)]"
      />
      <Container className="relative flex flex-col items-center pt-16 text-center md:pt-24">
        <img
          src={icon}
          alt="Juice app icon"
          width={120}
          height={120}
          className="size-24 animate-fade-up md:size-[120px]"
        />
        <h1 className="mt-6 animate-fade-up text-5xl font-semibold tracking-[-0.03em] [animation-delay:60ms] md:text-7xl">
          Juice
        </h1>
        <p className="mt-3 animate-fade-up text-2xl text-ink/80 [animation-delay:120ms] md:text-3xl">
          Your battery, in more detail.
        </p>
        <p className="mt-5 max-w-xl animate-fade-up text-base leading-7 text-muted-foreground [animation-delay:180ms] md:text-lg">
          Juice replaces Apple's battery menu bar item with an identical-looking icon. Click it to see where the power
          goes, app by app.
        </p>
        <div className="mt-8 flex animate-fade-up flex-col items-center gap-3 [animation-delay:240ms]">
          <DownloadButton />
          <p className="text-sm text-muted-foreground">
            {MACOS_LINE} · Version {VERSION}
          </p>
        </div>
        <div className="relative mt-14 w-full max-w-[360px] animate-fade-up [animation-delay:320ms] md:mt-20 md:max-w-[420px]">
          <img
            src={panel}
            alt="The Juice panel: battery level, a battery chart, power flow, apps by energy use, Energy Mode and battery health."
            width={772}
            height={1640}
            className="-mb-16 h-auto w-full md:-mb-24"
          />
          <div
            aria-hidden
            className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent"
          />
        </div>
      </Container>
    </section>
  );
}
