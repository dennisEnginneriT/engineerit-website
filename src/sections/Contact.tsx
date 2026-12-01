import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Sheet } from "../components/Sheet";
import { HandTitle, Kicker, Reveal } from "../components/Type";
import { Underline } from "../components/Scribbles";
import { LogoBadge, Wordmark } from "../components/Logo";
import { SectionLink } from "../components/SectionLink";
import { sections, site } from "../content";
import { vars } from "../lib/utils";
import styles from "./Contact.module.css";

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const id = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(id);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${text}`;
    }
  };

  return (
    <button type="button" className={styles.copy} onClick={copy} data-cursor="copy">
      <span aria-live="polite">{copied ? "copied!" : "copy"}</span>
    </button>
  );
}

/** Final sheet on every page: the call to action and the footer. */
export function Contact({ index = "07", tabX = "78%" }: { index?: string; tabX?: string }) {
  const year = new Date().getFullYear();
  return (
    <Sheet id="contact" index={index} label="Contact" tone="orange" tabX={tabX} bodyClassName={styles.body}>
      <div className={styles.inner}>
        <Kicker index={index}>Contact — say hello</Kicker>

        <h2 id="contact-title" className={styles.title}>
          <span className="sr-only">Let's engineer it.</span>
          <span className={styles.titleRow} aria-hidden="true">
            <HandTitle as="span" text="Let's" />
            <span className={styles.keep}>
              <HandTitle as="span" text="engineer" delay={120} />
              <LogoBadge animate className={styles.it} style={vars({ d: 450 })} />
            </span>
          </span>
        </h2>

        <Reveal as="p" className={`reveal ${styles.lede}`} delay={200}>
          Got a messy data problem, a half-built platform or a bold idea? Tell us about it.
        </Reveal>

        <Reveal className={`reveal ${styles.mailRow}`} delay={300}>
          <a className={styles.mail} href={`mailto:${site.email}`} data-cursor="write">
            {site.email}
            <Underline className={styles.mailLine} style={vars({ d0: 700 })} strokeWidth={6} />
          </a>
          <CopyButton text={site.email} />
        </Reveal>
      </div>

      <footer className={styles.footer}>
        <nav aria-label="Footer" className={styles.footNav}>
          <ul>
            {sections.map((section) =>
              section.id === "clients" ? (
                <li key={section.id}>
                  <Link to="/clients">{section.label}</Link>
                </li>
              ) : (
                <li key={section.id}>
                  <SectionLink to={section.id}>{section.label}</SectionLink>
                </li>
              ),
            )}
          </ul>
        </nav>
        <p className={styles.legal}>
          © {site.since}–{year} EngineeriT. All rights reserved.
          <br />
          Estd. {site.since} · Located in {site.location}
        </p>
        <SectionLink to="top" className={`pen ${styles.top}`} data-cursor="whee">
          back to the top ↑
        </SectionLink>
      </footer>

      <div className={styles.giant} aria-hidden="true">
        <Wordmark label={null} className={styles.giantMark} />
      </div>
    </Sheet>
  );
}
