import type { CSSProperties, SVGProps } from "react";
import { CIRCLE, IT, LOCKUP_VIEWBOX, MARK_VIEWBOX, WORD, WORDMARK_VIEWBOX } from "../brand/logo";
import { useReveal } from "../hooks/useReveal";
import { cx } from "../lib/utils";
import styles from "./Logo.module.css";

type LogoProps = {
  className?: string;
  style?: CSSProperties;
  /** Accessible name; pass null when a parent (e.g. a link) already names it. */
  label?: string | null;
};

const a11y = (label?: string | null): SVGProps<SVGSVGElement> =>
  label ? { role: "img", "aria-label": label } : { "aria-hidden": true, focusable: false };

/**
 * The square mark: frame, "Engineer" and the iT badge, exactly as the master.
 * When animated, the frame draws itself, the word rises and the badge stamps in.
 * The badge letters are knocked out, so they show whatever sits behind.
 */
export function LogoLockup({ className, style, label = "EngineeriT", animate = false }: LogoProps & { animate?: boolean }) {
  const ref = useReveal<SVGSVGElement>();
  return (
    <svg
      ref={animate ? ref : undefined}
      viewBox={LOCKUP_VIEWBOX}
      className={cx(styles.lockup, animate && "draw", animate && styles.animate, className)}
      style={style}
      {...a11y(label)}
    >
      <rect className={styles.paper} x="32" y="32" width="936" height="936" />
      <rect className={cx(styles.frame, "ln")} pathLength={1} x="16" y="16" width="968" height="968" />
      <path className={styles.word} d={WORD} />
      <path className={styles.badge} d={CIRCLE + IT} fillRule="evenodd" />
    </svg>
  );
}

/** "Engineer" + badge, without the frame — for headers and tight spaces. */
export function Wordmark({ className, style, label = "EngineeriT" }: LogoProps) {
  return (
    <svg viewBox={WORDMARK_VIEWBOX} className={cx(styles.wordmark, className)} style={style} {...a11y(label)}>
      <path d={WORD} />
      <path d={CIRCLE + IT} fillRule="evenodd" />
    </svg>
  );
}

/** The iT badge on its own; optionally stamps in when scrolled into view. */
export function LogoBadge({ className, style, label = null, animate = false }: LogoProps & { animate?: boolean }) {
  const ref = useReveal<SVGSVGElement>();
  return (
    <svg
      ref={animate ? ref : undefined}
      viewBox={MARK_VIEWBOX}
      className={cx(styles.mark, animate && styles.stamp, className)}
      style={style}
      {...a11y(label)}
    >
      <path d={CIRCLE + IT} fillRule="evenodd" />
    </svg>
  );
}
