import { useId } from "react";

export type GlyphState = { percent: number; charging?: boolean; lowPower?: boolean };

/** What the app's Style.isLow says: red at 10 % and under, also while charging. */
export const isLow = (percent: number) => percent <= 10;

// SF Pro Bold 9.5: cap height 0.705 em, digits about 0.62 em wide.
const DIGIT_W = 5.9;
const BASELINE = 6 + (9.5 * 0.705) / 2 + 0.375;
// bolt.fill at 6 pt heavy.
const BOLT = { w: 4.5, h: 6.6 };
const BOLT_PATH = "M2.9 0 0.2 3.8h1.65L1.3 6.6l3-3.9H2.55L2.9 0Z";

/**
 * Juice's menu bar glyph, with the app's own measurements (Sources/BatteryIcon.swift):
 * body 23 x 12 with a 3.5 corner, the empty part at 55 % and the fill solid, the percentage
 * (and the bolt while charging) cut out of the shape in SF Pro Bold 9.5, and a 1.5 x 4 cap
 * 1 pt away at 64 %. It is a template image, so it takes the text colour, except when low
 * (red) or in Low Power Mode (yellow).
 */
export function BatteryGlyph({
  percent = 80,
  charging = false,
  lowPower = false,
  className = "h-[12px] w-auto",
}: GlyphState & { className?: string }) {
  const id = useId();
  const p = Math.max(0, Math.min(100, Math.round(percent)));
  const coloured = lowPower || isLow(p);
  const fill = lowPower ? "var(--color-saver)" : isLow(p) ? "var(--color-low)" : "currentColor";
  const label = String(p);
  const textW = label.length * DIGIT_W;
  const total = textW + (charging ? BOLT.w - 0.5 : 0);
  const start = 11.5 - total / 2 + (charging ? 0.5 : 0);
  const say = `Battery ${p} percent${charging ? ", charging" : ""}${lowPower ? ", Low Power Mode" : ""}`;

  return (
    <svg viewBox="0 0 25.5 12" className={className} role="img" aria-label={say}>
      <defs>
        <mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width="23" height="12">
          <rect width="23" height="12" fill="white" />
          <text
            x={start + textW / 2}
            y={BASELINE}
            textAnchor="middle"
            fontFamily="-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Geist Variable', system-ui, sans-serif"
            fontWeight="700"
            fontSize="9.5"
            textLength={textW}
            lengthAdjust="spacingAndGlyphs"
            fill="black"
          >
            {label}
          </text>
          {charging && (
            <path d={BOLT_PATH} transform={`translate(${start + textW - 0.5} ${6 - BOLT.h / 2})`} fill="black" />
          )}
        </mask>
        <clipPath id={`${id}-body`}>
          <rect width="23" height="12" rx="3.5" />
        </clipPath>
      </defs>
      <g mask={`url(#${id})`} clipPath={`url(#${id}-body)`}>
        <rect width="23" height="12" fill="currentColor" fillOpacity={coloured ? 0.495 : 0.55} />
        <rect width={Math.round(23 * p * 2) / 200} height="12" fill={fill} />
      </g>
      <path
        d="M24 4a1.5 1.5 0 0 1 1.5 1.5v1A1.5 1.5 0 0 1 24 8z"
        fill={p >= 100 ? fill : "currentColor"}
        fillOpacity={p >= 100 ? 1 : 0.64}
      />
    </svg>
  );
}
