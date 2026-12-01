import type { CSSProperties } from "react";
import { cx } from "../lib/utils";
import { useReveal } from "../hooks/useReveal";

/**
 * Hand-drawn marks. Strokes carry `pathLength="1"` + class `ln`, so the global
 * `.draw` rule can ink them in once their container receives [data-inview].
 */
type MarkProps = {
  className?: string;
  style?: CSSProperties;
  strokeWidth?: number;
};

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  focusable: false,
};

export function Underline({ className, style, strokeWidth = 7 }: MarkProps) {
  const ref = useReveal<SVGSVGElement>();
  return (
    <svg ref={ref} viewBox="0 0 300 30" preserveAspectRatio="none" className={cx("draw", className)} style={style} {...base} strokeWidth={strokeWidth}>
      <path className="ln" pathLength={1} d="M4 18 C 60 8, 120 24, 180 14 S 270 10, 296 16" />
      <path className="ln" pathLength={1} d="M34 25 C 100 18, 190 23, 282 19" style={{ "--d": 350 } as CSSProperties} />
    </svg>
  );
}

export function CircleMark({ className, style, strokeWidth = 5 }: MarkProps) {
  const ref = useReveal<SVGSVGElement>();
  return (
    <svg ref={ref} viewBox="0 0 220 110" preserveAspectRatio="none" className={cx("draw", className)} style={style} {...base} strokeWidth={strokeWidth}>
      <path
        className="ln"
        pathLength={1}
        d="M162 14 C 120 2, 36 6, 14 44 C -2 76, 64 104, 126 98 C 186 92, 214 62, 198 34 C 186 16, 140 8, 98 12"
      />
    </svg>
  );
}

export function Arrow({ className, style, strokeWidth = 4 }: MarkProps) {
  const ref = useReveal<SVGSVGElement>();
  return (
    <svg ref={ref} viewBox="0 0 120 90" className={cx("draw", className)} style={style} {...base} strokeWidth={strokeWidth}>
      <path className="ln" pathLength={1} d="M8 76 C 26 34, 64 14, 106 24" />
      <path className="ln" pathLength={1} d="M84 10 L 108 24 L 88 44" style={{ "--d": 500 } as CSSProperties} />
    </svg>
  );
}

export function ArrowDown({ className, style, strokeWidth = 4 }: MarkProps) {
  const ref = useReveal<SVGSVGElement>();
  return (
    <svg ref={ref} viewBox="0 0 80 120" className={cx("draw", className)} style={style} {...base} strokeWidth={strokeWidth}>
      <path className="ln" pathLength={1} d="M18 8 C 62 28, 70 70, 40 108" />
      <path className="ln" pathLength={1} d="M22 92 L 40 110 L 60 96" style={{ "--d": 500 } as CSSProperties} />
    </svg>
  );
}

export function Squiggle({ className, style, strokeWidth = 5 }: MarkProps) {
  const ref = useReveal<SVGSVGElement>();
  return (
    <svg ref={ref} viewBox="0 0 112 40" className={cx("draw", className)} style={style} {...base} strokeWidth={strokeWidth}>
      <path className="ln" pathLength={1} d="M4 20 C 14 4, 24 4, 30 20 S 46 36, 56 20 S 72 4, 82 20 S 98 36, 108 20" />
    </svg>
  );
}

export function Tick({ className, style, strokeWidth = 5 }: MarkProps) {
  const ref = useReveal<SVGSVGElement>();
  return (
    <svg ref={ref} viewBox="0 0 46 40" className={cx("draw", className)} style={style} {...base} strokeWidth={strokeWidth}>
      <path className="ln" pathLength={1} d="M5 22 C 9 26, 13 30, 17 35 C 24 22, 32 12, 42 5" />
    </svg>
  );
}

/** Eight-spoke asterisk used as a separator. Solid, not drawn. */
export function Spark({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden="true" focusable="false">
      <path
        d="M12 1.5v21M1.5 12h21M4.6 4.6l14.8 14.8M19.4 4.6L4.6 19.4"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Small diagonal "external link" arrow. */
export function ArrowUpRight({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <path d="M6 18 18 6M8 5.5h10.5V16" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="square" />
    </svg>
  );
}
