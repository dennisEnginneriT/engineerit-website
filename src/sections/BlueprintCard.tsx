import type { CSSProperties } from "react";
import { useReveal } from "../hooks/useReveal";
import styles from "./BlueprintCard.module.css";

const d = (ms: number) => ({ "--d": ms }) as CSSProperties;

/** Fig. 01 — a data pipeline drawn as a technical sketch. Flow lines animate. */
export function BlueprintCard() {
  const ref = useReveal<HTMLElement>();
  return (
    <figure ref={ref} className={`${styles.card} blueprint`}>
      <span className={`tape ${styles.tape}`} aria-hidden="true" />
      <figcaption className={styles.caption}>
        <span>Fig. 01</span>
        <span>Data flow, simplified</span>
      </figcaption>

      <svg
        viewBox="0 0 640 300"
        className={`${styles.diagram} draw`}
        role="img"
        aria-label="Diagram: data moves from sources, through ingestion and transformation, into trusted insight."
      >
        {/* sources — a database */}
        <g className={styles.node}>
          <path className="ln" pathLength={1} style={d(100)} d="M60 98 C60 86 120 86 120 98 C120 110 60 110 60 98" />
          <path className="ln" pathLength={1} style={d(200)} d="M60 98 V174 C60 186 120 186 120 174 V98" />
          <path className="ln" pathLength={1} style={d(300)} d="M60 136 C60 148 120 148 120 136" />
        </g>
        {/* ingest — a funnel */}
        <g className={styles.node}>
          <path className="ln" pathLength={1} style={d(450)} d="M196 100 H284 L254 142 V176 L226 188 V142 Z" />
        </g>
        {/* transform — a turning gear */}
        <g className={`${styles.node} ${styles.gear}`}>
          <circle className="ln" pathLength={1} style={d(600)} cx="400" cy="138" r="30" />
          <circle className="ln" pathLength={1} style={d(650)} cx="400" cy="138" r="11" />
          <path
            className="ln"
            pathLength={1}
            style={d(700)}
            d="M430 138 H443 M421 159 L430 168 M400 168 V181 M379 159 L370 168 M370 138 H357 M379 117 L370 108 M400 108 V95 M421 117 L430 108"
          />
        </g>
        {/* insight — a chart */}
        <g className={styles.node}>
          <path className="ln" pathLength={1} style={d(850)} d="M520 92 V182 H606" />
          <path className={`ln ${styles.bar}`} pathLength={1} style={d(950)} d="M538 182 V158 M556 182 V132 M574 182 V146 M592 182 V112" />
        </g>

        {/* flow lines */}
        <g className={styles.flows}>
          <path d="M130 138 H184" />
          <path d="M294 138 H352" />
          <path d="M452 138 H506" />
        </g>
        <g className={styles.heads}>
          <path d="M176 130 L186 138 L176 146" />
          <path d="M344 130 L354 138 L344 146" />
          <path d="M498 130 L508 138 L498 146" />
        </g>

        {/* labels */}
        <g className={styles.labels}>
          <text x="90" y="222">SOURCES</text>
          <text x="240" y="222">INGEST</text>
          <text x="400" y="222">TRANSFORM</text>
          <text x="563" y="222">INSIGHT</text>
        </g>

        {/* hand annotations */}
        <g className={styles.notes}>
          <text x="40" y="52" transform="rotate(-6 40 52)">messy in</text>
          <path className="ln" pathLength={1} style={d(1200)} d="M78 60 C 84 70, 88 76, 90 84" />
          <text x="512" y="50" transform="rotate(5 512 50)">trusted out</text>
          <path className="ln" pathLength={1} style={d(1300)} d="M560 60 C 562 68, 562 74, 560 82" />
          <text x="356" y="44" transform="rotate(-3 356 44)">the fun bit</text>
          <path className="ln" pathLength={1} style={d(1400)} d="M398 52 C 402 62, 400 70, 398 80" />
        </g>

        {/* dimension line, engineering-drawing style */}
        <g className={styles.dims}>
          <path d="M60 262 H606 M60 252 V272 M606 252 V272 M72 256 L60 262 L72 268 M594 256 L606 262 L594 268" />
          <rect x="246" y="250" width="174" height="24" />
          <text x="333" y="267">4 STAGES · 0 SURPRISES</text>
        </g>
      </svg>
    </figure>
  );
}
