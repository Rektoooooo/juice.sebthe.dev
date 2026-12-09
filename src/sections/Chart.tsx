import { useState } from "react";
import { Capsule } from "../components/Capsule";
import { Reveal } from "../components/Reveal";
import { cx } from "../lib/product";

type Range = "1h" | "24h";
const RANGES = [
  { id: "1h", title: "1 h" },
  { id: "24h", title: "24 h" },
] as const;

/** Linear segments between (index, level) knots. */
function trace(count: number, knots: Array<[number, number]>) {
  return Array.from({ length: count }, (_, i) => {
    const k = knots.findIndex(([x]) => x >= i);
    if (k <= 0) return knots[0][1];
    const [x0, y0] = knots[k - 1];
    const [x1, y1] = knots[k];
    return Math.round(y0 + ((y1 - y0) * (i - x0)) / (x1 - x0));
  });
}

/* An example day in 15-minute bars: a morning on battery, a lunchtime charge held at 80 %, an evening. */
const N = 96;
const DAY = trace(N, [
  [0, 78],
  [30, 75],
  [50, 21],
  [56, 8],
  [63, 80],
  [68, 80],
  [95, 41],
]);
const DAY_WASH = { from: 56, to: 68 };
/* An example hour in one-minute bars, on the charger throughout. */
const M = 60;
const HOUR = trace(M, [
  [0, 12],
  [59, 71],
]);
const TICKS: Record<Range, string[]> = {
  "24h": ["00", "06", "12", "18"],
  "1h": ["20:15", "20:30", "20:45", "21:00"],
};

/*
 * One set of 96 bars serves both ranges, so switching is a morph and not a re-render. Each bar
 * is a strip one 96th of the chart wide, moved by transform and revealed by clip-path. Going to
 * 1 h zooms into the right-hand end: the last 60 bars spread across the chart and take the
 * hour's levels, the first 36 slide off to the left.
 */
const SPREAD = N / M;

function Bars({ range }: { range: Range }) {
  const hour = range === "1h";
  const wash = hour ? { x: 0, w: 1 } : { x: DAY_WASH.from / N, w: (DAY_WASH.to - DAY_WASH.from + 1) / N };
  return (
    <div className="relative h-[220px] overflow-hidden md:h-[380px]">
      {[0, 50, 100].map((v) => (
        <div
          key={v}
          className={cx("absolute inset-x-0 border-rule", v === 100 ? "top-0 border-t" : "border-b")}
          style={v === 100 ? undefined : { bottom: `${v}%` }}
        />
      ))}
      <div
        className="wash absolute inset-0 border-b-[3px] border-juice bg-juice/14"
        style={{ transform: `translateX(${wash.x * 100}%) scaleX(${wash.w})` }}
      />
      {DAY.map((day, i) => {
        const j = i - (N - M);
        const level = Math.max(hour && j >= 0 ? HOUR[j] : day, 2);
        const gone = hour && j < 0;
        return (
          <span
            key={i}
            className={cx("bar", level < 20 ? "bg-low" : "bg-juice")}
            style={{
              width: `${100 / N}%`,
              transform: hour ? `translateX(${(j * SPREAD + 0.15) * 100}%) scaleX(1.3)` : `translateX(${i * 100}%)`,
              clipPath: `inset(${100 - level}% 16% 0 16% round 99px 99px 0 0)`,
              opacity: gone ? 0 : 1,
              transitionDelay: `${hour ? Math.max(j, 0) : i}ms`,
            }}
          />
        );
      })}
    </div>
  );
}

/** The battery level chart, run the full width of the page. */
export function Chart() {
  const [range, setRange] = useState<Range>("24h");

  return (
    <section id="chart" className="border-b border-rule py-24 md:py-36">
      <div className="wrap">
        <Reveal className="grid items-end gap-x-20 gap-y-8 lg:grid-cols-[1fr_1.05fr]">
          <h2 className="display text-[clamp(2.5rem,5.2vw,4.25rem)]">
            The day your <span className="text-ink/38">battery had.</span>
          </h2>
          <p className="lede max-w-[32rem]">
            The last hour or the last twenty-four. Green bars, red once the level is under 20 %, and a green wash for
            the time spent on the charger. It's modelled on System Settings › Battery, without the trip to System
            Settings.
          </p>
        </Reveal>

        <Reveal delay={80}>
          <figure className="mt-14 md:mt-20">
            <div className="mb-6 flex items-center justify-between">
              <figcaption className="note text-ink-soft">
                Battery level · example{" "}
                <span key={range} className="fade-in inline-block">
                  {range === "24h" ? "day" : "hour"}
                </span>
              </figcaption>
              <Capsule options={RANGES} value={range} onChange={setRange} label="Chart range" tone="light" />
            </div>
            <div className="grid grid-cols-[1fr_auto] gap-x-3 md:gap-x-5">
              <Bars range={range} />
              <div className="note relative w-8 text-ink-soft" aria-hidden>
                {[100, 50, 0].map((v) => (
                  <span key={v} className="absolute left-0 translate-y-1/2" style={{ bottom: `${v}%` }}>
                    {v}%
                  </span>
                ))}
              </div>
              <div className="note mt-3 grid text-ink-soft" aria-hidden>
                {(["24h", "1h"] as const).map((r) => (
                  <div
                    key={r}
                    className={cx(
                      "col-start-1 row-start-1 grid grid-cols-4 transition-opacity duration-300 ease-out-soft",
                      r === "1h" && "text-right",
                      r !== range && "opacity-0",
                    )}
                  >
                    {TICKS[r].map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
