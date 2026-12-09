import { useEffect, useRef, useState, type RefObject } from "react";

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

type Spring = {
  /** Pull toward the target. 260 settles in roughly 350 ms. */
  stiffness?: number;
  /** 1 is critically damped (no overshoot); below 1 it overshoots a little, like a macOS control. */
  ratio?: number;
  /** Changes this small, arriving while the value is at rest, are applied at once: dragging never lags. */
  snap?: number;
  /** How close counts as arrived. */
  precision?: number;
};

/**
 * A number that follows its target on a spring. Retargeting mid-flight carries the velocity
 * over, so quick successive changes stay continuous instead of restarting.
 */
export function useSpring(target: number, { stiffness = 260, ratio = 1, snap = 0, precision = 0.01 }: Spring = {}) {
  const [value, setValue] = useState(target);
  const s = useRef({ x: target, v: 0, target, raf: 0, stiffness, ratio, precision });
  s.current.stiffness = stiffness;
  s.current.ratio = ratio;
  s.current.precision = precision;

  useEffect(() => {
    const st = s.current;
    st.target = target;
    if (st.raf) return; // already moving: the loop picks the new target up
    if (st.x === target) return;
    if (reduced() || Math.abs(target - st.x) <= snap) {
      st.x = target;
      st.v = 0;
      setValue(target);
      return;
    }
    let last = performance.now();
    const step = (now: number) => {
      const dt = Math.min(0.034, (now - last) / 1000);
      last = now;
      // Small fixed sub-steps keep the integration stable on slow frames.
      const n = Math.max(1, Math.ceil(dt / 0.004));
      const h = dt / n;
      const damping = 2 * Math.sqrt(st.stiffness) * st.ratio;
      for (let i = 0; i < n; i++) {
        st.v += (-st.stiffness * (st.x - st.target) - damping * st.v) * h;
        st.x += st.v * h;
      }
      if (Math.abs(st.x - st.target) < st.precision && Math.abs(st.v) < st.precision * 10) {
        st.x = st.target;
        st.v = 0;
        st.raf = 0;
      } else {
        st.raf = requestAnimationFrame(step);
      }
      setValue(st.x);
    };
    st.raf = requestAnimationFrame(step);
  }, [target, snap]);

  useEffect(() => {
    const st = s.current;
    return () => {
      cancelAnimationFrame(st.raf);
      st.raf = 0;
    };
  }, []);

  return value;
}

/** True once the element has come into view (and stays true), or always when `once` is false and it is visible. */
export function useInView<T extends Element>(
  ref: RefObject<T | null>,
  { once = true, margin = "0px 0px -12% 0px" } = {},
) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) io.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { rootMargin: margin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, once, margin]);
  return inView;
}
