import type { CSSProperties } from "react";
import type { Client } from "../content";
import { ArrowUpRight } from "./Scribbles";
import { cx, vars } from "../lib/utils";
import styles from "./ClientSticker.module.css";

/** A client logo as a die-cut sticker with tape. Links out to the client. */
export function ClientSticker({
  client,
  index,
  className,
  style,
  height = 64,
  showLabel = true,
}: {
  client: Client;
  index?: number;
  className?: string;
  style?: CSSProperties;
  height?: number;
  showLabel?: boolean;
}) {
  const width = Math.round((client.w / client.h) * height);
  return (
    <a
      href={client.href}
      target="_blank"
      rel="noopener noreferrer"
      className={cx(styles.sticker, className)}
      style={{ ...vars({ "logo-h": `${height}px` }), ...style }}
      data-cursor="visit ↗"
    >
      <span className={cx("tape", styles.tape)} aria-hidden="true" />
      <span className={styles.face}>
        <img src={client.logo} alt={client.name} width={width} height={height} loading="lazy" decoding="async" />
      </span>
      {showLabel && (
        <span className={styles.label}>
          {index !== undefined && <span className={styles.index}>{String(index + 1).padStart(2, "0")}</span>}
          <span>{client.name}</span>
          <ArrowUpRight className={styles.arrow} />
        </span>
      )}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
