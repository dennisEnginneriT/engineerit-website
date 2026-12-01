import type { CSSProperties } from "react";

/** Join class names, skipping falsy values. */
export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

/** Typed helper for CSS custom properties in `style` props. */
export function vars(values: Record<string, string | number>): CSSProperties {
  const out: Record<string, string | number> = {};
  for (const [key, value] of Object.entries(values)) out[`--${key}`] = value;
  return out as CSSProperties;
}

export const pad2 = (n: number) => String(n).padStart(2, "0");

/** Deterministic pseudo-random in [-1, 1] — stable rotations without Math.random(). */
export function jitter(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return (x - Math.floor(x)) * 2 - 1;
}
