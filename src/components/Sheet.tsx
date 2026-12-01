import type { ReactNode } from "react";
import { cx, vars } from "../lib/utils";

export type Tone = "paper" | "lime" | "cobalt" | "ink" | "orange";

/**
 * A drawing sheet: sticky so the next one slides over it, with a binder tab
 * poking out of its top edge. The anchor sits *outside* the sticky element so
 * in-page links always resolve to the sheet's real position in the flow.
 */
export function Sheet({
  id,
  index,
  label,
  tone,
  tabX,
  className,
  bodyClassName,
  before,
  children,
}: {
  id: string;
  index: string;
  label: string;
  tone: Tone;
  /** Horizontal position of the binder tab, e.g. "22%". */
  tabX?: string;
  className?: string;
  bodyClassName?: string;
  /** Rendered outside the clipped body, e.g. a band overlapping the previous sheet. */
  before?: ReactNode;
  children: ReactNode;
}) {
  return (
    <>
      <span id={id} className="sheet-anchor" />
      <section
        className={cx("sheet", `tone-${tone}`, className)}
        data-sheet=""
        aria-labelledby={`${id}-title`}
      >
        {tabX && (
          <div className="sheet__tab" style={vars({ "tab-x": tabX })} aria-hidden="true">
            <b>{index}</b>
            <span>{label}</span>
          </div>
        )}
        {before}
        <div className={cx("sheet__body", bodyClassName)}>{children}</div>
      </section>
    </>
  );
}
