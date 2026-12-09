import { Reveal } from "../components/Reveal";
import { useState } from "react";
import { BatteryGlyph, isLow, type GlyphState } from "../components/BatteryGlyph";
import { Capsule } from "../components/Capsule";
import { cx } from "../lib/product";

type Mode = "battery" | "charging" | "saver";
const MODES = [
  { id: "battery", title: "On battery" },
  { id: "charging", title: "Charging" },
  { id: "saver", title: "Low Power" },
] as const;

const SPECIMENS: Array<GlyphState & { caption: string }> = [
  { percent: 80, caption: "Battery" },
  { percent: 54, charging: true, caption: "Charging" },
  { percent: 9, caption: "≤ 10 %" },
  { percent: 37, lowPower: true, caption: "Low Power" },
];

function Strip({ tone }: { tone: "light" | "dark" }) {
  return (
    <div
      className={cx(
        "grid grid-cols-4 rounded-[10px] py-3",
        tone === "light" ? "bg-white text-black ring-1 ring-rule" : "bg-[#28282c] text-white",
      )}
    >
      {SPECIMENS.map((s) => (
        <span key={s.caption} className="flex justify-center">
          <BatteryGlyph {...s} />
        </span>
      ))}
    </div>
  );
}

/** The glyph as a drawing: blown up, dimensioned, and yours to drag through its states. */
export function Icon() {
  const [percent, setPercent] = useState(64);
  const [mode, setMode] = useState<Mode>("battery");
  const [dragging, setDragging] = useState(false);
  const state =
    mode === "saver"
      ? "yellow: Low Power Mode"
      : isLow(percent)
        ? "red: 10 % and under"
        : "template: takes the menu bar's colour";

  return (
    <section id="icon" className="border-b border-rule py-24 md:py-36">
      <div className="wrap grid items-start gap-x-16 gap-y-16 lg:grid-cols-[1.25fr_1fr]">
        <Reveal className="order-2 lg:order-1" delay={80}>
          <figure>
            <div className="relative pt-9 pl-9 sm:pt-11 sm:pl-12">
              {/* 23 pt across the body */}
              <div
                aria-hidden
                className="note absolute top-0 right-[9.8%] left-9 flex items-center gap-3 text-ink-soft sm:left-12"
              >
                <span className="h-3 flex-1 border-l border-ink/40 bg-[linear-gradient(var(--color-rule),var(--color-rule))] bg-[length:100%_1px] bg-center bg-no-repeat" />
                23 pt
                <span className="h-3 flex-1 border-r border-ink/40 bg-[linear-gradient(var(--color-rule),var(--color-rule))] bg-[length:100%_1px] bg-center bg-no-repeat" />
              </div>
              {/* 12 pt down it */}
              <div
                aria-hidden
                className="note absolute top-9 bottom-0 left-0 flex w-3 flex-col items-center gap-3 text-ink-soft sm:top-11"
              >
                <span className="w-3 flex-1 border-t border-ink/40 bg-[linear-gradient(var(--color-rule),var(--color-rule))] bg-[length:1px_100%] bg-center bg-no-repeat" />
                <span className="rotate-180 [writing-mode:vertical-rl]">12 pt</span>
                <span className="w-3 flex-1 border-b border-ink/40 bg-[linear-gradient(var(--color-rule),var(--color-rule))] bg-[length:1px_100%] bg-center bg-no-repeat" />
              </div>
              <BatteryGlyph
                percent={percent}
                charging={mode === "charging"}
                lowPower={mode === "saver"}
                tracking={dragging}
                className="block h-auto w-full"
              />
            </div>

            <div className="mt-8 pl-9 sm:pl-12">
              <label className="block">
                <span className="sr-only">Charge level</span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={percent}
                  onChange={(e) => setPercent(Number(e.target.value))}
                  onPointerMove={(e) => e.buttons > 0 && !dragging && setDragging(true)}
                  onPointerUp={() => setDragging(false)}
                  onPointerCancel={() => setDragging(false)}
                  onBlur={() => setDragging(false)}
                  className="charge w-full"
                />
              </label>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
                <Capsule options={MODES} value={mode} onChange={setMode} label="Power state" tone="light" />
                <p className="note text-ink-soft" aria-live="polite">
                  {percent} % · {state}
                </p>
              </div>
              <figcaption className="note mt-8 border-t border-rule pt-4 leading-5 text-ink-soft">
                Corner 3.5 pt · cap 1.5 × 4 pt, 1 pt away · digits SF Pro Bold 9.5 pt, cut out of the body
              </figcaption>
            </div>
          </figure>
        </Reveal>

        <Reveal className="order-1 lg:order-2 lg:pt-8">
          <h2 className="display text-[clamp(2.5rem,5.2vw,4.25rem)]">
            You won't notice it. <span className="text-ink/38">That's the point.</span>
          </h2>
          <p className="lede mt-7">
            Juice replaces Apple's battery item and draws it the same way: the body with the percentage cut out of it, a
            bolt while it charges, red when it's nearly empty, yellow in Low Power Mode. It was measured against Apple's
            own at 2×, point for point.
          </p>
          <p className="lede mt-4">Drag the charge and see for yourself.</p>

          <div className="mt-12 max-w-[26rem]">
            <p className="note mb-3 text-ink-soft">Actual size, light and dark menu bar</p>
            <div className="grid gap-2">
              <Strip tone="light" />
              <Strip tone="dark" />
            </div>
            <ul className="note mt-3 grid grid-cols-4 text-center leading-4 text-ink-soft">
              {SPECIMENS.map((s) => (
                <li key={s.caption} className="px-1">
                  {s.caption}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
