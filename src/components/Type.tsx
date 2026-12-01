import type { CSSProperties, ElementType, ReactNode } from "react";
import { useReveal } from "../hooks/useReveal";
import { site } from "../content";
import { cx, vars } from "../lib/utils";

type HeadingTag = "h1" | "h2" | "h3" | "p" | "span" | "div";

/**
 * Marker heading that inks in word by word. Screen readers get the plain
 * sentence; the split words are presentation only. A "\n" in `text` forces
 * a line break.
 */
export function HandTitle({
  text,
  as: Tag = "h2",
  id,
  className,
  delay = 0,
  children,
}: {
  text: string;
  as?: HeadingTag;
  id?: string;
  className?: string;
  delay?: number;
  /** Optional decoration rendered inside the heading (e.g. an underline). */
  children?: ReactNode;
}) {
  const ref = useReveal<HTMLElement>();
  const lines = text.split("\n").map((line) => line.trim().split(" "));
  let index = 0;
  return (
    <Tag ref={ref} id={id} className={cx("hand wipe", className)} style={vars({ d: delay })}>
      <span className="sr-only">{text.replace(/\n/g, " ")}</span>
      <span aria-hidden="true">
        {lines.map((words, l) => (
          <span key={l}>
            {l > 0 && <br />}
            {words.map((word, i) => (
              <span key={i}>
                <span className="w" style={vars({ i: index++ })}>
                  {word}
                </span>
                {i < words.length - 1 ? " " : ""}
              </span>
            ))}
          </span>
        ))}
      </span>
      {children}
    </Tag>
  );
}

/** Grotesque display lines that rise from behind a mask, one after another. */
export function Rise({
  lines,
  as: Tag = "div",
  className,
  delay = 0,
  label,
}: {
  lines: ReactNode[];
  as?: HeadingTag;
  className?: string;
  delay?: number;
  /** Accessible text when the visual lines are decorative fragments. */
  label?: string;
}) {
  const ref = useReveal<HTMLElement>();
  return (
    <Tag ref={ref} className={cx("rise", className)} style={vars({ d: delay })}>
      {label && <span className="sr-only">{label}</span>}
      {lines.map((line, i) => (
        <span className="l" key={i} aria-hidden={label ? true : undefined}>
          <span style={vars({ i })}>{line}</span>
        </span>
      ))}
    </Tag>
  );
}

/** Generic wrapper that receives [data-inview] when scrolled into view. */
export function Reveal({
  as: Tag = "div",
  className,
  delay,
  style,
  children,
  ...rest
}: {
  as?: ElementType;
  className?: string;
  delay?: number;
  style?: CSSProperties;
  children?: ReactNode;
  [key: string]: unknown;
}) {
  const ref = useReveal<HTMLElement>();
  return (
    <Tag ref={ref} className={className} style={{ ...style, ...(delay ? vars({ d: delay }) : null) }} {...rest}>
      {children}
    </Tag>
  );
}

export function Kicker({ index, children, className }: { index?: string; children: ReactNode; className?: string }) {
  return (
    <p className={cx("kicker", className)}>
      {index && <b>({index})</b>}
      <span>{children}</span>
    </p>
  );
}

/** Engineering-drawing title block — the "credibility" detail on every sheet. */
export function TitleBlock({ sheet, title, className }: { sheet: string; title: string; className?: string }) {
  const now = new Date();
  const rev = `${String(now.getFullYear()).slice(2)}.${String(now.getMonth() + 1).padStart(2, "0")}`;
  return (
    <dl className={cx("titleblock", className)} aria-hidden="true">
      <div>
        <dt>Project</dt>
        <dd>engineerit.tech</dd>
      </div>
      <div>
        <dt>Sheet</dt>
        <dd>{sheet} / 07</dd>
      </div>
      <div>
        <dt>Title</dt>
        <dd>{title}</dd>
      </div>
      <div>
        <dt>Rev</dt>
        <dd>{rev}</dd>
      </div>
      <div>
        <dt>Estd.</dt>
        <dd>{site.since}</dd>
      </div>
      <div>
        <dt>Located</dt>
        <dd>{site.location}</dd>
      </div>
    </dl>
  );
}
