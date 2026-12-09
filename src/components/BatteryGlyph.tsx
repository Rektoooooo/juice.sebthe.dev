/** The battery drawn like the system's menu bar item: an outline, a level fill and a nub. */
export function BatteryGlyph({ level = 0.8, charging = false }: { level?: number; charging?: boolean }) {
  const fill = Math.max(0, Math.min(1, level)) * 19;
  return (
    <svg viewBox="0 0 28 14" className="h-[13px] w-auto" aria-hidden>
      <rect
        x="0.75"
        y="0.75"
        width="23.5"
        height="12.5"
        rx="3.6"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.45"
        strokeWidth="1.5"
      />
      <rect x="3" y="3" width={fill} height="8" rx="1.8" fill="currentColor" />
      <path d="M26 4.8c.9.3 1.5 1.2 1.5 2.2s-.6 1.9-1.5 2.2z" fill="currentColor" fillOpacity="0.5" />
      {charging && (
        <path
          d="M13.6 2.2 9.4 7.6h3l-.9 4.2 4.2-5.4h-3z"
          fill="#09090b"
          stroke="currentColor"
          strokeOpacity="0.9"
          strokeWidth="0.6"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}
