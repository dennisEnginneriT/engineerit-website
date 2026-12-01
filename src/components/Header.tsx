import { forwardRef, useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Wordmark } from "./Logo";
import { SectionLink } from "./SectionLink";
import { useCountdown } from "../hooks/useCountdown";
import { site } from "../content";
import styles from "./Header.module.css";

const LAUNCH = new Date(site.launchDate);

/**
 * True while the big hero mark is on screen, so the logo never appears twice
 * at once. The hero sheet is sticky (it never leaves the viewport, the next
 * sheet slides over it), so instead of an IntersectionObserver we measure how
 * much of the mark the next sheet has covered, using its in-flow anchor.
 */
function useHeroLogoVisible() {
  const { pathname } = useLocation();
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const logo = document.getElementById("hero-logo");
    if (!logo) {
      setVisible(false);
      return;
    }
    const nextAnchor = logo.closest("[data-sheet]")?.nextElementSibling ?? null;
    let raf = 0;
    const check = () => {
      raf = 0;
      const box = logo.getBoundingClientRect();
      const coveredFrom = nextAnchor ? nextAnchor.getBoundingClientRect().top : Infinity;
      const shown = Math.min(box.bottom, coveredFrom) - Math.max(box.top, 90);
      setVisible(shown > box.height * 0.35);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);
  return visible;
}

export const Header = forwardRef<HTMLButtonElement, { menuOpen: boolean; onToggleMenu: () => void }>(
  function Header({ menuOpen, onToggleMenu }, menuButtonRef) {
    const { days, done } = useCountdown(LAUNCH);
    const heroLogoVisible = useHeroLogoVisible() && !menuOpen;
    return (
      <header className={styles.header}>
        <Link
          to="/"
          className={styles.mark}
          aria-label="EngineeriT — home"
          data-cursor="home"
          data-hidden={heroLogoVisible ? "" : undefined}
          inert={heroLogoVisible}
        >
          <Wordmark label={null} className={styles.wordmark} />
        </Link>

        <div className={styles.right}>
          <SectionLink
            to="launch"
            className={styles.status}
            data-cursor="t-minus"
            aria-label={done ? "We're live — see the launch section" : `Launch in ${days} days — see the countdown`}
          >
            <span className={styles.pulse} aria-hidden="true" />
            {done ? "We're live" : `Launch in ${days}d`}
          </SectionLink>
          <button
            ref={menuButtonRef}
            type="button"
            className={styles.menuButton}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            onClick={onToggleMenu}
            data-open={menuOpen ? "" : undefined}
          >
            <span className={styles.menuLabel}>{menuOpen ? "close" : "menu"}</span>
          </button>
        </div>
      </header>
    );
  },
);
