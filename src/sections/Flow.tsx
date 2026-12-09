import { BatteryCharging, BatteryMedium, Laptop, Plug } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Capsule } from "../components/Capsule";
import { cx } from "../lib/product";
import { useTween } from "../lib/useTween";

/** Three readings taken from the panel on one Mac, on a 140 W adapter that offers it 94 W. */
const READINGS = {
  a: { title: "At 59 %", adapter: 87, mac: 69, battery: 18, status: "2:32 until full" },
  b: { title: "At 72 %", adapter: 69, mac: 19, battery: 50, status: "1:08 until full" },
  c: { title: "At 80 %", adapter: 15, mac: 15, battery: 0, status: "Charging on hold" },
} as const;
type ReadingId = keyof typeof READINGS;
const OPTIONS = (Object.keys(READINGS) as ReadingId[]).map((id) => ({ id, title: READINGS[id].title }));
const OFFERED = 94;

/*
 * FlowDiagram's geometry (PanelUsage.swift) at four times its size: 0.44 pt per watt, capped
 * at 52 pt; two target rows 32 pt tall, 12 pt apart; each ribbon a pair of cubic curves whose
 * control points sit at mid-width.
 */
const K = 4;
const W = 600;
const H = 360;
const CENTRES = [H / 2 - 22 * K, H / 2 + 22 * K];
const X0 = 14;

function ribbons(mac: number, battery: number) {
  const total = mac + battery;
  const band = Math.min(52, Math.max(6, total * 0.44)) * K;
  const top = H / 2 - band / 2;
  let cursor = top;
  const mid = W / 2;
  const paths = [mac, battery].map((watts, i) => {
    if (watts <= 0.05) return null;
    const t = Math.max(2 * K, (band * watts) / total);
    const s0 = cursor;
    const s1 = cursor + t;
    const d0 = CENTRES[i] - t / 2;
    const d1 = CENTRES[i] + t / 2;
    cursor = s1;
    return {
      fill: `M${X0} ${s0}C${mid} ${s0} ${mid} ${d0} ${W} ${d0}L${W} ${d1}C${mid} ${d1} ${mid} ${s1} ${X0} ${s1}Z`,
      spine: `M${X0} ${(s0 + s1) / 2}C${mid} ${(s0 + s1) / 2} ${mid} ${CENTRES[i]} ${W} ${CENTRES[i]}`,
    };
  });
  return { band, top, paths };
}

function Disc({ children, green }: { children: ReactNode; green?: boolean }) {
  return (
    <span
      className={cx(
        "flex size-9 shrink-0 items-center justify-center rounded-full bg-white/8 md:size-14",
        green ? "text-juice" : "text-chalk",
      )}
    >
      {children}
    </span>
  );
}

const iconClass = "size-4 md:size-6";
const valueClass = "text-[22px] leading-none font-semibold tracking-[-0.03em] tabular-nums md:text-[46px]";
const captionClass = "mt-1 text-[13px] text-chalk-soft md:mt-2 md:text-[17px]";

/** The page's centrepiece: the panel's power flow, large enough to read from across the room. */
export function Flow() {
  const [id, setId] = useState<ReadingId>("a");
  const r = READINGS[id];
  const adapter = useTween(r.adapter);
  const mac = useTween(r.mac);
  const battery = useTween(r.battery);
  const { band, top, paths } = ribbons(mac, battery);
  const charging = r.battery > 0;

  return (
    <section id="power" className="bg-graphite text-chalk">
      <div className="wrap py-24 md:py-36">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-8">
          <h2 className="display text-[clamp(2.75rem,7.6vw,6.5rem)]" aria-live="polite">
            {r.adapter} W in.
            <br />
            <span className="text-chalk/45">{r.mac} to the Mac.</span>
            <br />
            {charging ? (
              <span className="text-juice">{r.battery} to the battery.</span>
            ) : (
              <span className="text-chalk/45">Battery on hold.</span>
            )}
          </h2>
          <div className="flex flex-col items-start gap-3 lg:items-end lg:pb-3">
            <p className="note text-chalk-soft">Three readings, one Mac</p>
            <Capsule options={OPTIONS} value={id} onChange={setId} label="Reading" />
          </div>
        </div>

        <figure className="mt-14 md:mt-20">
          <div className="flex h-[200px] items-stretch md:h-[360px]">
            <div className="flex w-[76px] shrink-0 flex-col items-center justify-center text-center md:w-[190px]">
              <Disc>
                <Plug aria-hidden className={iconClass} strokeWidth={2.2} />
              </Disc>
              <p className={cx(valueClass, "mt-3 md:mt-5")}>{Math.round(adapter)} W</p>
              <p className={captionClass}>Adapter</p>
            </div>

            <svg
              viewBox={`0 0 ${W} ${H}`}
              preserveAspectRatio="none"
              className="h-full min-w-0 flex-1"
              role="img"
              aria-label={`Power flow: ${r.adapter} watts from the adapter, ${r.mac} to the Mac${charging ? `, ${r.battery} to the battery` : ", battery on hold"}. Band thickness is watts.`}
            >
              <defs>
                <linearGradient id="to-mac" x1="0" x2="1" y1="0" y2="0">
                  <stop offset="0" stopColor="#fff" stopOpacity="0.18" />
                  <stop offset="1" stopColor="#fff" stopOpacity="0.34" />
                </linearGradient>
                <linearGradient id="to-battery" x1="0" x2="1" y1="0" y2="0">
                  <stop offset="0" stopColor="#fff" stopOpacity="0.18" />
                  <stop offset="1" stopColor="#33cc5c" stopOpacity="0.85" />
                </linearGradient>
              </defs>
              <rect x="0" y={top} width="9" height={band} rx="4.5" fill="#fff" fillOpacity="0.45" />
              {paths.map(
                (p, i) =>
                  p && (
                    <g key={i}>
                      <path d={p.fill} fill={`url(#${i === 0 ? "to-mac" : "to-battery"})`} />
                      <path
                        d={p.spine}
                        fill="none"
                        stroke={i === 0 ? "#fff" : "#d9ffe3"}
                        strokeOpacity="0.55"
                        strokeWidth="2"
                        strokeLinecap="round"
                        vectorEffect="non-scaling-stroke"
                        className="current"
                      />
                    </g>
                  ),
              )}
            </svg>

            <div className="relative w-[124px] shrink-0 md:w-[300px]">
              <div className="absolute top-[25.55%] left-3 flex -translate-y-1/2 items-center gap-2.5 md:left-6 md:gap-5">
                <Disc>
                  <Laptop aria-hidden className={iconClass} strokeWidth={2.2} />
                </Disc>
                <div>
                  <p className={valueClass}>{Math.round(mac)} W</p>
                  <p className={captionClass}>Mac</p>
                </div>
              </div>
              <div
                className={cx(
                  "absolute top-[74.45%] left-3 flex -translate-y-1/2 items-center gap-2.5 transition-opacity duration-300 md:left-6 md:gap-5",
                  !charging && "opacity-55",
                )}
              >
                <Disc green={charging}>
                  {charging ? (
                    <BatteryCharging aria-hidden className={iconClass} strokeWidth={2.2} />
                  ) : (
                    <BatteryMedium aria-hidden className={iconClass} strokeWidth={2.2} />
                  )}
                </Disc>
                <div>
                  <p className={cx(valueClass, charging && "text-juice")}>
                    {charging ? `${Math.round(battery)} W` : "On hold"}
                  </p>
                  <p className={captionClass}>Battery</p>
                </div>
              </div>
            </div>
          </div>
          <figcaption className="mt-10 flex flex-wrap justify-between gap-x-10 gap-y-2 border-t border-white/12 pt-5 text-[15px] text-chalk-soft md:text-[17px]">
            <span>
              {r.adapter} W of the {OFFERED} W this adapter offers
            </span>
            <span className="note self-center">{r.status}</span>
          </figcaption>
        </figure>

        <div className="mt-20 grid gap-x-16 gap-y-10 md:mt-28 md:grid-cols-2">
          <div>
            <h3 className="text-[22px] font-semibold tracking-[-0.02em] md:text-[26px]">Thickness is watts.</h3>
            <p className="mt-3 max-w-[30rem] text-[17px] leading-[1.55] text-chalk-soft md:text-[19px]">
              The adapter's power comes in on the left and splits: one band to the Mac, a green one to the battery. A
              heavy load looks heavy and a trickle is a thin pipe, so you've read it before you've read a number.
            </p>
          </div>
          <div>
            <h3 className="text-[22px] font-semibold tracking-[-0.02em] md:text-[26px]">
              And what the charger could give.
            </h3>
            <p className="mt-3 max-w-[30rem] text-[17px] leading-[1.55] text-chalk-soft md:text-[19px]">
              Under the flow, Juice says how much of the adapter's offer the Mac is taking. A 140 W brick on the wrong
              cable, or a monitor's port that tops out early, stops being a mystery.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
