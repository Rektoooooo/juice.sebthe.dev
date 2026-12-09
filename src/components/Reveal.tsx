import { useRef, type ReactNode } from "react";
import { cx } from "../lib/product";
import { useInView } from "../lib/motion";

/** Content that settles into place the first time it scrolls into view. Opacity and transform only. */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const shown = useInView(ref);
  return (
    <div
      ref={ref}
      className={cx("reveal", shown && "is-in", className)}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
