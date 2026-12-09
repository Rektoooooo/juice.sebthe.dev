import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { cx } from "../lib/product";

/**
 * The panel's quiet capsule switch (PanelUsage.swift, CapsuleSwitch): a track with a thumb that
 * slides under the chosen option. The thumb is one layer the size of the track, clipped to the
 * chosen option, so the slide animates clip-path only and never touches layout.
 */
export function Capsule<T extends string>({
  options,
  value,
  onChange,
  label,
  tone = "dark",
}: {
  options: ReadonlyArray<{ id: T; title: string }>;
  value: T;
  onChange: (id: T) => void;
  label: string;
  tone?: "dark" | "light";
}) {
  const dark = tone === "dark";
  const track = useRef<HTMLDivElement>(null);
  const [clip, setClip] = useState<{ left: number; right: number } | null>(null);
  const [slides, setSlides] = useState(false);

  useLayoutEffect(() => {
    const el = track.current;
    if (!el) return;
    const measure = () => {
      const on = el.querySelector<HTMLElement>('[aria-checked="true"]');
      if (!on) return;
      const pad = 3;
      setClip({ left: on.offsetLeft - pad, right: el.clientWidth - pad - (on.offsetLeft + on.offsetWidth) });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [value]);

  // The first placement is not a slide.
  useEffect(() => {
    const id = requestAnimationFrame(() => setSlides(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <div
      ref={track}
      role="radiogroup"
      aria-label={label}
      className={cx("relative inline-flex rounded-full p-[3px]", dark ? "bg-white/9" : "bg-ink/8")}
    >
      <span
        aria-hidden
        className={cx(
          "pointer-events-none absolute inset-[3px] rounded-full",
          dark ? "bg-white/20" : "bg-white",
          slides && "transition-[clip-path] duration-[420ms] ease-spring",
        )}
        style={{
          clipPath: clip ? `inset(0 ${clip.right}px 0 ${clip.left}px round 999px)` : "inset(0 100% 0 0 round 999px)",
        }}
      />
      {options.map((o) => {
        const on = o.id === value;
        return (
          <button
            key={o.id}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onChange(o.id)}
            className={cx(
              "relative h-8 rounded-full px-4 text-[14px] font-medium whitespace-nowrap transition-colors duration-300 ease-out-soft",
              dark
                ? on
                  ? "text-chalk"
                  : "text-chalk-soft hover:text-chalk"
                : on
                  ? "text-ink"
                  : "text-ink-soft hover:text-ink",
            )}
          >
            {o.title}
          </button>
        );
      })}
    </div>
  );
}
