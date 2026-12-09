import { useId, useLayoutEffect, useRef, useState } from "react";
import { useSpring } from "../lib/motion";

export type GlyphState = { percent: number; charging?: boolean; lowPower?: boolean };

/** What the app's Style.isLow says: red at 10 % and under, also while charging. */
export const isLow = (percent: number) => percent <= 10;

// SF Pro Bold 9.5: cap height 0.705 em, digits about 0.62 em wide.
const DIGIT_W = 5.9;
const BASELINE = 6 + (9.5 * 0.705) / 2 + 0.375;
// bolt.fill at 6 pt heavy.
const BOLT = { w: 4.5, h: 6.6 };
const BOLT_PATH = "M2.9 0 0.2 3.8h1.65L1.3 6.6l3-3.9H2.55L2.9 0Z";
const COLOUR = "fill 0.32s cubic-bezier(0.22, 1, 0.36, 1), fill-opacity 0.32s cubic-bezier(0.22, 1, 0.36, 1)";

/**
 * Juice's menu bar glyph, with the app's own measurements (Sources/BatteryIcon.swift):
 * body 23 x 12 with a 3.5 corner, the empty part at 55 % and the fill solid, the percentage
 * (and the bolt while charging) cut out of the shape in SF Pro Bold 9.5, and a 1.5 x 4 cap
 * 1 pt away at 64 %. It is a template image, so it takes the text colour, except when low
 * (red) or in Low Power Mode (yellow).
 *
 * State changes are eased: the fill slides to a new level, the colour crossfades, and the
 * bolt grows in beside the digits while they glide over to make room for it.
 */
export function BatteryGlyph({
  percent = 80,
  charging = false,
  lowPower = false,
  tracking = false,
  className = "h-[12px] w-auto",
}: GlyphState & {
  /** A pointer is dragging the level: follow it without perceptible lag. */ tracking?: boolean;
  className?: string;
}) {
  const id = useId();
  const p = Math.max(0, Math.min(100, Math.round(percent)));
  const coloured = lowPower || isLow(p);
  const fill = lowPower ? "var(--color-saver)" : isLow(p) ? "var(--color-low)" : "currentColor";
  const label = String(p);
  const say = `Battery ${p} percent${charging ? ", charging" : ""}${lowPower ? ", Low Power Mode" : ""}`;

  // The real width of the digits in whatever font drew them, so the bolt always abuts.
  const text = useRef<SVGTextElement>(null);
  const [textW, setTextW] = useState(label.length * DIGIT_W);
  useLayoutEffect(() => {
    const measure = () => {
      const w = text.current?.getComputedTextLength();
      if (w) setTextW(w);
    };
    measure();
    let live = true;
    document.fonts?.ready.then(() => live && measure());
    return () => {
      live = false;
    };
  }, [label]);

  // Level: follows a drag exactly, glides on a jump. Bolt: 0 (absent) to 1 (present), with a little spring.
  const level = useSpring(p, { snap: 3, stiffness: tracking ? 2400 : 300 });
  const bolt = useSpring(charging ? 1 : 0, { stiffness: 320, ratio: 0.72, precision: 0.002 });
  const k = Math.max(0, Math.min(1, bolt));

  // Digits, optionally followed by the bolt: they overlap by 0.5 and the pair sits 0.5 right of centre.
  const total = textW + k * (BOLT.w - 0.5);
  const centre = 11.5 - total / 2 + k * 0.5 + textW / 2;
  const boltX = centre + textW / 2 - 0.5 + BOLT.w / 2;
  const boltScale = Math.max(0, 0.55 + 0.45 * bolt);

  return (
    <svg viewBox="0 0 25.5 12" className={className} role="img" aria-label={say}>
      <defs>
        <mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width="23" height="12">
          <rect width="23" height="12" fill="white" />
          <text
            ref={text}
            x={centre}
            y={BASELINE}
            textAnchor="middle"
            fontFamily="-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Geist Variable', system-ui, sans-serif"
            fontWeight="700"
            fontSize="9.5"
            fill="black"
          >
            {label}
          </text>
          {k > 0 && (
            <path
              d={BOLT_PATH}
              transform={`translate(${boltX} 6) scale(${boltScale}) translate(${-BOLT.w / 2} ${-BOLT.h / 2})`}
              fill="black"
              fillOpacity={k}
            />
          )}
        </mask>
        <clipPath id={`${id}-body`}>
          <rect width="23" height="12" rx="3.5" />
        </clipPath>
      </defs>
      <g mask={`url(#${id})`} clipPath={`url(#${id}-body)`}>
        <rect
          width="23"
          height="12"
          fill="currentColor"
          fillOpacity={coloured ? 0.495 : 0.55}
          style={{ transition: COLOUR }}
        />
        <rect width={(23 * level) / 100} height="12" style={{ fill, transition: COLOUR }} />
      </g>
      <path
        d="M24 4a1.5 1.5 0 0 1 1.5 1.5v1A1.5 1.5 0 0 1 24 8z"
        style={{ fill: p >= 100 ? fill : "currentColor", fillOpacity: p >= 100 ? 1 : 0.64, transition: COLOUR }}
      />
    </svg>
  );
}
