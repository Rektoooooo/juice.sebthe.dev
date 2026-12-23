import { Reveal } from "../components/Reveal";
import icon from "../assets/icon.png";
import { DownloadButton } from "../components/Download";
import { AUTHOR, PERSONAL_SITE, REQUIREMENTS, VERSION, X_PROFILE, YEAR } from "../lib/product";

const LEDGER = [
  ["Price", "Free"],
  ["Account", "None"],
  ["Analytics", "None"],
  ["Network", "Update checks to this site. Nothing else leaves your Mac."],
] as const;

/** What Juice costs: in watts, in data, in money. Then the download, and the colophon. */
export function Closing() {
  return (
    <section id="privacy" className="bg-graphite text-chalk">
      <div className="wrap pt-24 md:pt-36">
        <Reveal>
          <p className="note text-chalk-soft">What Juice itself uses, about</p>
          <p className="display mt-4 text-[clamp(4.25rem,19vw,15rem)] whitespace-nowrap">
            0.006<span className="text-juice"> W</span>
          </p>
        </Reveal>
        <div className="mt-10 h-px bg-white/45 md:mt-14" />
        <Reveal className="mt-5 grid gap-x-20 gap-y-14 lg:grid-cols-[1fr_1.15fr]">
          <p className="max-w-[28rem] text-[17px] leading-[1.55] text-chalk-soft md:text-[19px]">
            On the panel's own scale, 0.44 points to the watt, that is a band 0.003 points thick. The line above is
            generous.
          </p>
          <dl className="border-t border-white/15 lg:mt-2">
            {LEDGER.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[7.5rem_1fr] gap-x-6 border-b border-white/15 py-5">
                <dt className="note pt-1.5 text-chalk-soft">{k}</dt>
                <dd className="text-[19px] leading-[1.35] font-medium tracking-[-0.01em] md:text-[22px]">{v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <div
          id="download"
          className="mt-24 flex flex-col gap-10 border-t border-white/15 py-16 md:mt-36 md:flex-row md:items-center md:justify-between md:py-24"
        >
          <div className="flex items-center gap-6 md:gap-8">
            <img
              src={icon}
              alt="Juice app icon"
              width={128}
              height={128}
              className="size-24 md:size-32"
              loading="lazy"
            />
            <div>
              <h2 className="display text-[clamp(2.75rem,6vw,5rem)]">Juice {VERSION}</h2>
              <p className="note mt-3 text-chalk-soft">{REQUIREMENTS}</p>
            </div>
          </div>
          <DownloadButton tone="chalk" />
        </div>

        <footer className="flex flex-col justify-between gap-2 border-t border-white/15 py-8 text-[14px] text-chalk-soft sm:flex-row">
          <p>
            © {YEAR} {AUTHOR}
          </p>
          <p>
            Made by{" "}
            <a
              href={PERSONAL_SITE}
              target="_blank"
              rel="noopener"
              className="text-chalk underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-juice"
            >
              sebthe.dev
            </a>
            {" · "}
            <a
              href={X_PROFILE}
              target="_blank"
              rel="noopener"
              className="text-chalk underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-juice"
            >
              @Rektoooooo on X
            </a>
          </p>
        </footer>
      </div>
    </section>
  );
}
