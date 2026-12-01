import type { ReactNode } from "react";
import { cx, vars } from "../lib/utils";

/**
 * Seamless CSS marquee. The second copy is `inert` + aria-hidden, so links
 * inside it are neither focusable nor announced twice.
 */
export function Marquee({
  children,
  duration = 40,
  reverse = false,
  className,
  label,
}: {
  children: ReactNode;
  duration?: number;
  reverse?: boolean;
  className?: string;
  label?: string;
}) {
  return (
    <div className={cx("marquee", className)} style={vars({ dur: `${duration}s` })} aria-label={label} role={label ? "region" : undefined}>
      <div className="marquee__track" data-reverse={reverse ? "" : undefined}>
        <div className="marquee__group">{children}</div>
        <div className="marquee__group" aria-hidden="true" inert>
          {children}
        </div>
      </div>
    </div>
  );
}
