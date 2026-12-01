import { Link } from "react-router-dom";
import { Sheet } from "../components/Sheet";
import { HandTitle, Kicker, Reveal, TitleBlock } from "../components/Type";
import { Arrow, ArrowUpRight, Spark, Underline } from "../components/Scribbles";
import { RotatingBadge } from "../components/RotatingBadge";
import { SectionLink } from "../components/SectionLink";
import { LogoLockup } from "../components/Logo";
import { site } from "../content";
import { vars } from "../lib/utils";
import styles from "./Hero.module.css";

/**
 * The logo, presented as Fig. 00 of the drawing set: drawn in on load, with a
 * dimension line, the master's caption lines and a couple of margin notes.
 */
function BrandFigure() {
  return (
    <figure id="hero-logo" className={styles.brand}>
      <Reveal className={styles.dim} aria-hidden="true">
        <span className={styles.fig}>Fig. 00 — the mark</span>
        <span className={styles.dimLine}>
          <svg viewBox="0 0 12 12" className={styles.dimArrowL}>
            <path d="M11 1 1 6l10 5" />
          </svg>
          <span className={styles.dimLabel}>1 : 1</span>
          <svg viewBox="0 0 12 12" className={styles.dimArrowR}>
            <path d="M1 1l10 5-10 5" />
          </svg>
        </span>
      </Reveal>

      <LogoLockup animate className={styles.logo} label="EngineeriT logo" />

      <Reveal as="figcaption" className={`reveal ${styles.captions}`} delay={1300}>
        <span className={styles.capLeft}>
          {site.tagline.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </span>
        <span className={styles.capRight}>
          <b>Estd. {site.since}</b>
          <span>Located in</span>
          <span>{site.location}</span>
        </span>
      </Reveal>

      <Reveal className={`reveal ${styles.notes}`} delay={1700} aria-hidden="true">
        <span className={`pen ${styles.noteLeft}`}>
          <Arrow className={styles.noteArrowL} style={vars({ d0: 1900 })} />
          yes, you too
        </span>
        <span className={`pen ${styles.noteRight}`}>
          hello from {site.location}!
          <Arrow className={styles.noteArrowR} style={vars({ d0: 2100 })} />
        </span>
      </Reveal>
    </figure>
  );
}

export function Hero() {
  return (
    <Sheet id="top" index="01" label="Intro" tone="paper" bodyClassName={`${styles.body} dotgrid`}>
      <div className={styles.halftone} data-speed="0.12" aria-hidden="true" />

      <div className={styles.inner}>
        <Kicker index="01" className={styles.kicker}>
          Hello, we're EngineeriT
        </Kicker>

        <BrandFigure />

        <div className={styles.copy}>
          <HandTitle as="h1" id="top-title" text={"Data,\ndone properly."} className={styles.title} delay={350}>
            <Underline className={styles.underline} style={vars({ d0: 1100 })} />
          </HandTitle>
          <Reveal as="p" className={`reveal ${styles.lede}`} delay={700}>
            We design, build and run the <span className="hl">data platforms, pipelines and software</span> that
            modern businesses quietly depend on.
          </Reveal>
          <Reveal className={`reveal ${styles.ctas}`} delay={850}>
            <SectionLink to="contact" className="btn" data-cursor="let's go">
              Start a project <ArrowUpRight />
            </SectionLink>
            <Link to="/clients" className="btn btn--paper" data-cursor="peek">
              Our clients
            </Link>
          </Reveal>
          <SectionLink
            to="launch"
            className={styles.badge}
            aria-label="Launching 1 January 2027 — see the countdown"
            data-cursor="t-minus"
          >
            <RotatingBadge text="Launching · 01.01.2027 · engineerit.tech · ">soon!</RotatingBadge>
          </SectionLink>
        </div>
      </div>

      <Spark className={styles.spark} />
      <TitleBlock sheet="01" title="Intro" className={styles.titleblock} />
    </Sheet>
  );
}
