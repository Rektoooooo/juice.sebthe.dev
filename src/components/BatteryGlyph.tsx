import { useId } from "react";

/**
 * Juice's menu bar glyph, with the app's own measurements (Sources/BatteryIcon.swift):
 * body 23 x 12 with a 3.5 corner, the empty part at 55 % and the fill solid, the
 * percentage cut out of the shape in SF Pro Bold 9.5, and a 1.5 x 4 cap 1 pt away at 64 %.
 */
export function BatteryGlyph({ percent = 80 }: { percent?: number }) {
  const id = useId();
  const level = Math.max(0, Math.min(100, percent)) / 100;
  return (
    <svg viewBox="0 0 25.5 12" className="h-[12px] w-auto" aria-label={`Battery ${percent} percent`}>
      <defs>
        <mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width="23" height="12">
          <rect width="23" height="12" fill="white" />
          <text
            x="11.5"
            y="9.4"
            textAnchor="middle"
            fontFamily="-apple-system, BlinkMacSystemFont, 'SF Pro Text', system-ui, sans-serif"
            fontWeight="700"
            fontSize="9.5"
            fill="black"
          >
            {percent}
          </text>
        </mask>
      </defs>
      <g mask={`url(#${id})`}>
        <rect width="23" height="12" rx="3.5" fill="currentColor" fillOpacity="0.55" />
        <clipPath id={`${id}-clip`}>
          <rect width="23" height="12" rx="3.5" />
        </clipPath>
        <rect width={23 * level} height="12" fill="currentColor" clipPath={`url(#${id}-clip)`} />
      </g>
      <path d="M24 4h0a1.5 1.5 0 0 1 1.5 1.5v1a1.5 1.5 0 0 1-1.5 1.5h0z" fill="currentColor" fillOpacity="0.64" />
    </svg>
  );
}
