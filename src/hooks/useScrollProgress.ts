import { useEffect, type RefObject } from "react";
import { prefersReducedMotion } from "./useMedia";

/**
 * Writes an eased 0→1 scroll progress to `--p` on the element: 0 when its top
 * reaches `start` (fraction of viewport height), 1 when its bottom reaches
 * `end`. The rAF loop only runs while the element is near the viewport.
 */
export function useScrollProgress(
  ref: RefObject<HTMLElement | null>,
  { start = 0.9, end = 0.55, ease = 0.14 } = {},
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      el.style.setProperty("--p", "1");
      return;
    }

    let current = 0;
    let raf = 0;
    let active = false;

    const target = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const span = vh * (start - end) + rect.height;
      return Math.min(1, Math.max(0, (vh * start - rect.top) / span));
    };

    const frame = () => {
      const goal = target();
      current += (goal - current) * ease;
      if (Math.abs(goal - current) < 0.0005) current = goal;
      el.style.setProperty("--p", current.toFixed(4));
      raf = active && current !== goal ? requestAnimationFrame(frame) : 0;
    };

    const wake = () => {
      if (active && !raf) raf = requestAnimationFrame(frame);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        active = entry.isIntersecting;
        wake();
      },
      { rootMargin: "25% 0px 25% 0px" },
    );
    io.observe(el);
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
    };
  }, [ref, start, end, ease]);
}
