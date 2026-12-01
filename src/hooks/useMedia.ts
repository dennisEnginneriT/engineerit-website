import { useSyncExternalStore } from "react";

const REDUCED = "(prefers-reduced-motion: reduce)";

export function matches(query: string): boolean {
  return typeof window !== "undefined" && window.matchMedia(query).matches;
}

export const prefersReducedMotion = () => matches(REDUCED);

/** Subscribe to a media query; re-renders when it flips. */
export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

export const useReducedMotion = () => useMediaQuery(REDUCED);
