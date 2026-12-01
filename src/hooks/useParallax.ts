import { useEffect } from "react";
import { prefersReducedMotion } from "./useMedia";

/**
 * Lightweight parallax: any element with `data-speed` drifts relative to its
 * parent's position in the viewport. Offsets are eased towards their target,
 * so stepped mouse-wheel scrolling still feels smooth — without hijacking
 * native scroll (find-in-page, keyboard and assistive tech keep working).
 */
export function useParallax(deps: unknown[] = []) {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const items = Array.from(document.querySelectorAll<HTMLElement>("[data-speed]")).map((el) => ({
      el,
      parent: el.parentElement ?? el,
      speed: Number(el.dataset.speed) || 0,
      current: 0,
    }));
    if (!items.length) return;

    let raf = 0;
    const frame = () => {
      const vh = window.innerHeight;
      let moving = false;
      for (const item of items) {
        const rect = item.parent.getBoundingClientRect();
        if (rect.bottom < -vh || rect.top > vh * 2) continue;
        const goal = (rect.top + rect.height / 2 - vh / 2) * -item.speed;
        item.current += (goal - item.current) * 0.12;
        if (Math.abs(goal - item.current) > 0.2) moving = true;
        item.el.style.translate = `0 ${item.current.toFixed(2)}px`;
      }
      raf = moving ? requestAnimationFrame(frame) : 0;
    };
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };

    wake();
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
      items.forEach((item) => (item.el.style.translate = ""));
    };
  }, deps);
}
