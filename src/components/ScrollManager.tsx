import { useEffect, useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";
import { prefersReducedMotion } from "../hooks/useMedia";

const STORE_KEY = "engineerit:scroll";

/** Scroll positions per history entry; kept in sessionStorage so reloads restore too. */
const saved: Record<string, number> = (() => {
  try {
    return JSON.parse(sessionStorage.getItem(STORE_KEY) ?? "{}") as Record<string, number>;
  } catch {
    return {};
  }
})();

function remember(key: string, y: number) {
  saved[key] = y;
  try {
    sessionStorage.setItem(STORE_KEY, JSON.stringify(saved));
  } catch {
    /* storage unavailable (private mode, blocked): in-memory still works */
  }
}

function isReloadOrHistoryLoad(): boolean {
  const [entry] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
  return entry?.type === "reload" || entry?.type === "back_forward";
}

function jumpTo(y: number) {
  const html = document.documentElement;
  html.style.scrollBehavior = "auto";
  window.scrollTo(0, y);
  html.style.scrollBehavior = "";
}

/**
 * Small replacement for React Router's <ScrollRestoration> (which needs the
 * much heavier data router):
 *  - `#section` links on the same page glide to their anchor;
 *  - arriving on a page jumps to its `#section`, or starts at the top;
 *  - back/forward and reloads return to where you were.
 */
export function ScrollManager() {
  const { key, hash, pathname } = useLocation();
  const navigationType = useNavigationType();
  const currentKey = useRef(key);
  const previousPath = useRef(pathname);
  const lastY = useRef(0);
  const firstRun = useRef(true);

  useEffect(() => {
    history.scrollRestoration = "manual";
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        lastY.current = window.scrollY;
      });
    };
    const onPageHide = () => remember(currentKey.current, window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pagehide", onPageHide);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pagehide", onPageHide);
    };
  }, []);

  useLayoutEffect(() => {
    const isFirst = firstRun.current;
    firstRun.current = false;
    if (!isFirst) remember(currentKey.current, lastY.current);
    currentKey.current = key;
    const samePage = !isFirst && previousPath.current === pathname;
    previousPath.current = pathname;
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;

    // 1. In-page jump. This also covers native anchors (e.g. the skip link),
    //    which React Router reports with a shared "default" key.
    if (samePage && target) {
      target.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
      return;
    }

    // 2. Restore on back/forward, or on a reload (first render only — a fresh
    //    visit always reuses the "default" key, so it must not restore).
    const restorable = isFirst ? isReloadOrHistoryLoad() : navigationType === "POP";
    let place: (() => void) | null = null;
    if (restorable && key in saved) place = () => jumpTo(saved[key]);
    else if (target) place = () => jumpTo(target.getBoundingClientRect().top + window.scrollY);

    if (place) {
      place();
      // Web fonts swapping in can change section heights on a first load;
      // re-apply once they are ready unless the visitor has already scrolled.
      if (isFirst && document.fonts) {
        const landed = window.scrollY;
        document.fonts.ready.then(() => {
          if (Math.abs(window.scrollY - landed) < 4) place?.();
        });
      }
      return;
    }

    // 3. Anything else: a new page starts at the top.
    jumpTo(0);
  }, [key, hash, pathname, navigationType]);

  return null;
}
