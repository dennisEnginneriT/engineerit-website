import type { CSSProperties, ReactNode } from "react";
import type { DoodleName } from "../content";
import { cx } from "../lib/utils";
import { useReveal } from "../hooks/useReveal";

/** Line-art icons drawn on a 120×120 grid, deliberately a little wonky. */
const art: Record<DoodleName, ReactNode> = {
  database: (
    <>
      <path className="ln" pathLength={1} d="M21 31 C23 17 97 19 99 30 C98 43 24 43 21 31" />
      <path className="ln" pathLength={1} d="M21 31 C20 50 23 70 22 88 C24 103 97 102 98 88 C97 70 100 50 99 30" />
      <path className="ln" pathLength={1} d="M22 59 C25 73 96 72 98 58" />
    </>
  ),
  pipes: (
    <>
      <path className="ln" pathLength={1} d="M6 36 H52 C70 36 78 44 78 62 V114" />
      <path className="ln" pathLength={1} d="M6 58 H48 C54 58 56 62 56 68 V114" />
      <path className="ln" pathLength={1} d="M38 28 V66 M48 96 H86" />
      <path className="ln" pathLength={1} d="M102 66 C95 77 95 84 102 86 C109 84 109 77 102 66" />
    </>
  ),
  cloud: (
    <>
      <path className="ln" pathLength={1} d="M30 88 C12 88 10 62 30 60 C28 38 56 28 68 46 C76 32 104 38 100 62 C118 62 118 88 98 88 Z" />
      <path className="ln" pathLength={1} d="M60 80 V56 M50 65 L60 55 L70 65" />
    </>
  ),
  chart: (
    <>
      <path className="ln" pathLength={1} d="M16 14 V104 H110" />
      <path className="ln" pathLength={1} d="M30 104 V78 H44 V104 M52 104 V58 H66 V104 M74 104 V68 H88 V104" />
      <path className="ln" pathLength={1} d="M26 60 L50 40 L70 50 L100 20 M86 19 H101 V34" />
    </>
  ),
  network: (
    <>
      <path className="ln" pathLength={1} d="M32 35 L52 55 M32 85 L52 65 M69 55 L88 32 M69 65 L88 88 M24 39 V81" />
      <circle className="ln" pathLength={1} cx="24" cy="30" r="9" />
      <circle className="ln" pathLength={1} cx="24" cy="90" r="9" />
      <circle className="ln" pathLength={1} cx="60" cy="60" r="11" />
      <circle className="ln" pathLength={1} cx="96" cy="26" r="9" />
      <circle className="ln" pathLength={1} cx="96" cy="94" r="9" />
    </>
  ),
  code: (
    <>
      <path className="ln" pathLength={1} d="M40 30 L14 60 L40 90" />
      <path className="ln" pathLength={1} d="M80 30 L106 60 L80 90" />
      <path className="ln" pathLength={1} d="M68 20 L52 100" />
    </>
  ),
  magnifier: (
    <>
      <path className="ln" pathLength={1} d="M52 20 C70 20 82 34 82 50 C82 68 68 80 52 80 C34 80 22 66 22 50 C22 33 36 20 52 20" />
      <path className="ln" pathLength={1} d="M74 73 L104 104" />
      <path className="ln" pathLength={1} d="M37 42 C39 35 44 32 49 31" />
    </>
  ),
  pencil: (
    <>
      <path className="ln" pathLength={1} d="M22 98 L30 72 L86 16 L104 34 L48 90 Z" />
      <path className="ln" pathLength={1} d="M76 26 L94 44 M30 72 L48 90" />
      <path className="ln" pathLength={1} d="M14 110 C28 104 40 112 56 106" />
    </>
  ),
  gear: (
    <>
      <circle className="ln" pathLength={1} cx="60" cy="60" r="30" />
      <circle className="ln" pathLength={1} cx="60" cy="60" r="12" />
      <path className="ln" pathLength={1} d="M90 60 H103 M81 81 L90 90 M60 90 V103 M39 81 L30 90 M30 60 H17 M39 39 L30 30 M60 30 V17 M81 39 L90 30" />
    </>
  ),
  plane: (
    <>
      <path className="ln" pathLength={1} d="M8 58 L112 14 L80 104 L60 72 Z" />
      <path className="ln" pathLength={1} d="M60 72 L112 14 M60 72 L58 98 L72 86" />
      <path className="ln" pathLength={1} d="M4 88 H28 M12 102 H38" />
    </>
  ),
  pulse: (
    <>
      <path className="ln" pathLength={1} d="M6 64 H34 L44 36 L58 94 L70 46 L80 64 H114" />
      <path className="ln" pathLength={1} d="M30 24 C46 12 74 12 90 24 M84 14 L91 25 L80 30" />
    </>
  ),
};

export function Doodle({
  name,
  className,
  style,
  strokeWidth = 5,
}: {
  name: DoodleName;
  className?: string;
  style?: CSSProperties;
  strokeWidth?: number;
}) {
  const ref = useReveal<SVGSVGElement>();
  return (
    <svg
      ref={ref}
      viewBox="0 0 120 120"
      className={cx("draw", className)}
      style={style}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {art[name]}
    </svg>
  );
}
