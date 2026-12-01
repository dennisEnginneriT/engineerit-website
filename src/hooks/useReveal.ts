import { useCallback } from "react";
import { prefersReducedMotion } from "./useMedia";

/**
 * One shared IntersectionObserver for every reveal on the page. Visible
 * elements get a `data-inview` attribute (React never manages it, so it
 * survives re-renders) and are then unobserved — reveals play once.
 */
let observer: IntersectionObserver | null = null;

/**
 * Long delays exist to choreograph the first screen. Something revealed later
 * by scrolling should respond promptly, so cap its delays (`--d` per element,
 * `--d0` per drawn mark) while keeping the shorter staggers intact.
 */
const CAPS: Array<[string, number]> = [
  ["--d", 300],
  ["--d0", 400],
];
function capDelays(el: Element) {
  if (!(el instanceof HTMLElement || el instanceof SVGElement)) return;
  const computed = getComputedStyle(el);
  for (const [name, max] of CAPS) {
    if (parseFloat(computed.getPropertyValue(name)) > max) el.style.setProperty(name, String(max));
  }
}

function getObserver(): IntersectionObserver {
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        capDelays(entry.target);
        entry.target.setAttribute("data-inview", "");
        observer?.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -12% 0px", threshold: 0.12 },
  );
  return observer;
}

export function useReveal<T extends Element = HTMLElement>() {
  return useCallback((el: T | null) => {
    if (!el) return;
    if (prefersReducedMotion() || typeof IntersectionObserver === "undefined") {
      el.setAttribute("data-inview", "");
      return;
    }
    // Already on screen when it mounts (e.g. the first view): play straight away,
    // even in the bottom strip the observer's margin would otherwise ignore.
    const box = el.getBoundingClientRect();
    if (box.top < window.innerHeight && box.bottom > 0) {
      el.setAttribute("data-inview", "");
      return;
    }
    const io = getObserver();
    io.observe(el);
    return () => io.unobserve(el);
  }, []);
}
