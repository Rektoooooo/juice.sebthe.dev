import { cx } from "../lib/product";

/**
 * The panel's quiet capsule switch (PanelUsage.swift, CapsuleSwitch): a track with a thumb
 * under the chosen option. Used here wherever the page lets you change what a figure shows.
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
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={cx("inline-flex rounded-full p-[3px]", dark ? "bg-white/9" : "bg-ink/8")}
    >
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
              "h-8 rounded-full px-4 text-[14px] font-medium whitespace-nowrap transition-colors duration-200",
              dark
                ? on
                  ? "bg-white/20 text-chalk"
                  : "text-chalk-soft hover:text-chalk"
                : on
                  ? "bg-white text-ink shadow-[0_1px_2px_rgb(16_16_18/0.18)]"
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
