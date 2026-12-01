import { useEffect, useState } from "react";
import { SectionLink } from "./SectionLink";
import { sections } from "../content";
import { cx, pad2 } from "../lib/utils";
import styles from "./SheetRail.module.css";

/** Desktop side index: one tab per sheet, the current one circled in marker. */
export function SheetRail() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const anchors = sections
      .map((section) => document.getElementById(section.id))
      .filter((el): el is HTMLElement => el !== null);
    let raf = 0;
    const measure = () => {
      raf = 0;
      const line = window.innerHeight * 0.45;
      let index = 0;
      anchors.forEach((anchor, i) => {
        if (anchor.getBoundingClientRect().top <= line) index = i;
      });
      setActive(index);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <nav className={styles.rail} aria-label="Sheets">
      <ol>
        {sections.map((section, i) => (
          <li key={section.id}>
            <SectionLink
              to={section.id}
              className={cx(styles.tab, i === active && styles.active)}
              aria-current={i === active ? "true" : undefined}
              aria-label={`${pad2(i + 1)} ${section.label}`}
            >
              <span className={styles.num}>{pad2(i + 1)}</span>
              <span className={styles.label} aria-hidden="true">
                {section.label}
              </span>
              <svg className={styles.ring} viewBox="0 0 60 44" aria-hidden="true">
                <path pathLength={1} d="M44 6 C 30 0, 6 4, 4 22 C 3 38, 34 42, 50 34 C 60 28, 58 10, 40 6 C 32 5, 26 6, 22 8" />
              </svg>
            </SectionLink>
          </li>
        ))}
      </ol>
    </nav>
  );
}
