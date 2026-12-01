import { useId, type ReactNode } from "react";
import { cx } from "../lib/utils";
import styles from "./RotatingBadge.module.css";

/** Circular rotating text sticker — the "launch date" stamp. */
export function RotatingBadge({
  text,
  className,
  children,
}: {
  text: string;
  className?: string;
  children?: ReactNode;
}) {
  const pathId = `ring-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return (
    <span className={cx(styles.badge, className)} aria-hidden="true">
      <svg viewBox="0 0 200 200" className={styles.ring} focusable="false">
        <defs>
          <path id={pathId} d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
        </defs>
        <text className={styles.text}>
          <textPath href={`#${pathId}`} textLength="462" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <span className={styles.core}>{children}</span>
    </span>
  );
}
