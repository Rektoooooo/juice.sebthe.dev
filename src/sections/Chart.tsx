import { useState } from "react";
import { Capsule } from "../components/Capsule";
import { cx } from "../lib/product";

type Range = "1h" | "24h";
const RANGES = [
  { id: "1h", title: "1 h" },
  { id: "24h", title: "24 h" },
] as const;

type Series = { levels: number[]; charging: boolean[]; ticks: string[] };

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
const DAY: Series = {
  levels: trace(96, [
    [0, 78],
    [30, 75],
    [50, 21],
    [56, 8],
    [63, 80],
    [68, 80],
    [95, 41],
  ]),
  charging: Array.from({ length: 96 }, (_, i) => i >= 56 && i <= 68),
  ticks: ["00", "06", "12", "18"],
};
/* An example hour in one-minute bars, on the charger throughout. */
const HOUR: Series = {
  levels: trace(60, [
    [0, 12],
    [59, 71],
  ]),
  charging: Array.from({ length: 60 }, () => true),
  ticks: ["20:15", "20:30", "20:45", "21:00"],
};

function Bars({ series }: { series: Series }) {
  const n = series.levels.length;
  const first = series.charging.indexOf(true);
  const last = series.charging.lastIndexOf(true);
  return (
    <div className="relative h-[220px] md:h-[380px]">
      {[0, 50, 100].map((v) => (
        <div key={v} className="absolute inset-x-0 border-t border-rule" style={{ bottom: `${v}%` }} />
      ))}
      {first >= 0 && (
        <div
          className="absolute inset-y-0 border-b-[3px] border-juice bg-juice/14"
          style={{ left: `${(first / n) * 100}%`, width: `${((last - first + 1) / n) * 100}%` }}
        />
      )}
      <div className="absolute inset-0 flex items-end gap-px sm:gap-[3px] md:gap-1">
        {series.levels.map((level, i) => (
          <span
            key={i}
            className={cx("flex-1 rounded-t-full", level < 20 ? "bg-low" : "bg-juice")}
            style={{ height: `${Math.max(level, 2)}%` }}
          />
        ))}
      </div>
    </div>
  );
}

/** The battery level chart, run the full width of the page. */
export function Chart() {
  const [range, setRange] = useState<Range>("24h");
  const series = range === "24h" ? DAY : HOUR;

  return (
    <section id="chart" className="border-b border-rule py-24 md:py-36">
      <div className="wrap">
        <div className="grid items-end gap-x-20 gap-y-8 lg:grid-cols-[1fr_1.05fr]">
          <h2 className="display text-[clamp(2.5rem,5.2vw,4.25rem)]">
            The day your <span className="text-ink/38">battery had.</span>
          </h2>
          <p className="lede max-w-[32rem]">
            The last hour or the last twenty-four. Green bars, red once the level is under 20 %, and a green wash for
            the time spent on the charger. It's modelled on System Settings › Battery, without the trip to System
            Settings.
          </p>
        </div>

        <figure className="mt-14 md:mt-20">
          <div className="mb-6 flex items-center justify-between">
            <figcaption className="note text-ink-soft">
              Battery level · example {range === "24h" ? "day" : "hour"}
            </figcaption>
            <Capsule options={RANGES} value={range} onChange={setRange} label="Chart range" tone="light" />
          </div>
          <div className="grid grid-cols-[1fr_auto] gap-x-3 md:gap-x-5">
            <Bars series={series} />
            <div className="note relative w-8 text-ink-soft" aria-hidden>
              {[100, 50, 0].map((v) => (
                <span key={v} className="absolute left-0 translate-y-1/2" style={{ bottom: `${v}%` }}>
                  {v}%
                </span>
              ))}
            </div>
            <div className="note mt-3 grid grid-cols-4 text-ink-soft" aria-hidden>
              {series.ticks.map((t) => (
                <span key={t} className={range === "1h" ? "text-right" : undefined}>
                  {t}
                </span>
              ))}
            </div>
          </div>
        </figure>
      </div>
    </section>
  );
}
