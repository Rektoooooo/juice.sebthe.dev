import { Reveal } from "../components/Reveal";
import { ArrowUpRight, Laptop } from "lucide-react";
import airflow from "../assets/app-airflow.png";
import bow from "../assets/app-bow.png";
import claude from "../assets/app-claude.png";

/** A reading from the panel, charging at 87 W: three apps and everything that belongs to none. */
const ROWS = [
  { name: "Claude", watts: 0.8, label: "0.8 W", icon: claude },
  { name: "Bow", watts: 0.3, label: "0.3 W", icon: bow },
  { name: "Airflow", watts: 0.2, label: "0.2 W", icon: airflow },
  { name: "macOS & Display", watts: 68, label: "68 W", icon: null },
] as const;
const MAX = Math.max(...ROWS.map((r) => r.watts));

/** The panel's Apps list, set a size larger than life. */
function AppsCard() {
  return (
    <div className="rounded-[28px] bg-glass p-6 font-system text-chalk shadow-[0_40px_80px_-40px_rgb(16_16_18/0.55)] ring-1 ring-white/10 ring-inset sm:p-8">
      <div className="flex items-center justify-between">
        <p className="text-[17px] font-semibold text-chalk-soft">Apps</p>
        <div aria-hidden className="inline-flex rounded-full bg-white/9 p-[3px] text-[14px] font-medium">
          <span className="rounded-full bg-white/20 px-3.5 py-1">Now</span>
          <span className="px-3.5 py-1 text-chalk-soft">Since Unplugged</span>
        </div>
      </div>
      <ul className="mt-6 space-y-5">
        {ROWS.map((r) => (
          <li key={r.name} className="flex items-center gap-4">
            {r.icon ? (
              <img src={r.icon} alt="" width={40} height={40} className="-m-0.5 size-10" />
            ) : (
              <span className="flex size-9 items-center justify-center rounded-[9px] bg-white/7 text-chalk-soft">
                <Laptop aria-hidden className="size-4" strokeWidth={2.2} />
              </span>
            )}
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-3">
                <span className="truncate text-[19px]">{r.name}</span>
                <span className="text-[17px] font-medium text-chalk-soft tabular-nums">{r.label}</span>
              </div>
              <div className="mt-2 h-1 rounded-full bg-white/9">
                <div
                  className="h-full min-w-1 rounded-full bg-white/50"
                  style={{ width: `${(r.watts / MAX) * 100}%`, opacity: r.icon ? 1 : 0.6 }}
                />
              </div>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-6 flex items-center justify-end gap-1 text-[15px] font-medium text-chalk-soft">
        Activity Monitor <ArrowUpRight aria-hidden className="size-4" strokeWidth={2.2} />
      </p>
    </div>
  );
}

export function Apps() {
  return (
    <section id="apps" className="border-b border-rule py-24 md:py-36">
      <div className="wrap grid items-center gap-x-20 gap-y-14 lg:grid-cols-[1fr_1.05fr]">
        <Reveal>
          <h2 className="display text-[clamp(2.5rem,5.2vw,4.25rem)]">
            Which app.
            <br />
            <span className="text-ink/38">How many watts.</span>
          </h2>
          <p className="lede mt-7 max-w-[32rem]">
            macOS measures the energy every process uses. Juice shows it as what it is, in watts, with the heaviest app
            at the top, and turns the figure orange once an app passes 5 W.
          </p>
          <dl className="mt-10 max-w-[32rem] border-t border-rule">
            <div className="grid gap-x-8 gap-y-1 border-b border-rule py-5 sm:grid-cols-[9.5rem_1fr]">
              <dt className="note pt-1 text-ink-soft">Helpers count</dt>
              <dd className="text-[17px] leading-[1.5]">
                Helper processes are rolled into the app that started them. A hidden{" "}
                <code className="rounded-[5px] bg-ink/7 px-1.5 py-0.5 font-mono text-[15px]">node</code> process counts
                toward Claude, where it belongs.
              </dd>
            </div>
            <div className="grid gap-x-8 gap-y-1 border-b border-rule py-5 sm:grid-cols-[9.5rem_1fr]">
              <dt className="note pt-1 text-ink-soft">Two views</dt>
              <dd className="text-[17px] leading-[1.5]">
                Now, for what is drawing power this minute. Since Unplugged, for what has used the battery since you
                left the charger.
              </dd>
            </div>
          </dl>
        </Reveal>
        <Reveal delay={80}>
          <AppsCard />
        </Reveal>
      </div>
    </section>
  );
}
