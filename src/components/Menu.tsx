import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { SectionLink } from "./SectionLink";
import { Doodle } from "./Doodle";
import { sections, site } from "../content";
import { pad2, vars } from "../lib/utils";
import styles from "./Menu.module.css";

/**
 * Full-screen menu that irises open from the menu button. While open, the rest
 * of the page is made `inert` by the layout, so focus stays here; Escape closes.
 */
export function Menu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    const focusTimer = window.setTimeout(
      () => ref.current?.querySelector<HTMLAnchorElement>("a")?.focus({ preventScroll: true }),
      80,
    );
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = "";
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <div
      ref={ref}
      id="site-menu"
      className={styles.menu}
      data-open={open ? "" : undefined}
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      inert={!open}
    >
      <div className={`${styles.inner} blueprint`}>
        <nav aria-label="Main" className={styles.nav}>
          <ol className={styles.list}>
            {sections.map((section, i) => {
              const content = (
                <>
                  <span className={styles.num}>{pad2(i + 1)}</span>
                  <span className={styles.label}>{section.label}</span>
                  {section.id === "clients" && <span className={styles.page}>page ↗</span>}
                  <span className={styles.note} aria-hidden="true">
                    {section.note}
                  </span>
                </>
              );
              return (
                <li key={section.id} className={styles.item} style={vars({ i })}>
                  {section.id === "clients" ? (
                    <Link to="/clients" className={styles.link} onClick={onClose}>
                      {content}
                    </Link>
                  ) : (
                    <SectionLink to={section.id} className={styles.link} onClick={onClose}>
                      {content}
                    </SectionLink>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        <aside className={styles.aside}>
          <p className={styles.asideLabel}>Say hello</p>
          <a className={`${styles.mail} scrawl-link`} href={`mailto:${site.email}`}>
            {site.email}
          </a>
          <p className={styles.asideLabel}>Launching</p>
          <p className={styles.asideValue}>01.01.2027</p>
          <Doodle name="pencil" className={styles.doodle} strokeWidth={4} />
          <p className={styles.hint}>
            <kbd>esc</kbd> to close
          </p>
        </aside>
      </div>
    </div>
  );
}
