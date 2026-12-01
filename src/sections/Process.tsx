import { useRef } from "react";
import { Sheet } from "../components/Sheet";
import { HandTitle, Kicker, Reveal, TitleBlock } from "../components/Type";
import { Doodle } from "../components/Doodle";
import { steps } from "../content";
import { useScrollProgress } from "../hooks/useScrollProgress";
import { pad2, vars } from "../lib/utils";
import styles from "./Process.module.css";

/* A wobbly line through five nodes, with a loop at "Build" — it's never a straight line. */
const DESKTOP_PATH =
  "M0 330 C 40 312, 70 300, 100 300 C 170 300, 230 352, 300 352 C 370 352, 430 300, 500 300 " +
  "C 556 300, 590 330, 616 346 C 652 368, 690 326, 668 304 C 646 284, 610 318, 640 340 " +
  "C 660 352, 682 352, 700 352 C 770 352, 830 300, 900 300 C 940 300, 970 312, 1000 322";

const MOBILE_PATH = "M20 0 C 32 90, 8 180, 20 270 S 34 450, 20 540 S 6 720, 20 810 S 30 930, 20 1000";

export function Process() {
  const flowRef = useRef<HTMLDivElement>(null);
  // end > 0.9: the line must complete before the sheet sticks (it stops moving then).
  useScrollProgress(flowRef, { start: 0.85, end: 0.95 });

  return (
    <Sheet id="process" index="04" label="Process" tone="cobalt" tabX="36%" bodyClassName={`${styles.body} blueprint`}>
      <div className={styles.inner}>
        <header className={styles.head}>
          <Kicker index="04">Method — five steps, zero magic</Kicker>
          <HandTitle id="process-title" text="How we work" className={styles.title} />
          <Reveal as="p" className={`reveal ${styles.intro}`} delay={300}>
            The same rhythm on every project, whatever its size — so you always know what's happening and what comes
            next.
          </Reveal>
        </header>

        <div ref={flowRef} className={styles.flow}>
          <svg className={styles.pathDesktop} viewBox="0 0 1000 640" preserveAspectRatio="none" aria-hidden="true">
            <path className={styles.ghostPath} d={DESKTOP_PATH} />
            <path className={styles.livePath} d={DESKTOP_PATH} />
          </svg>
          <svg className={styles.pathMobile} viewBox="0 0 40 1000" preserveAspectRatio="none" aria-hidden="true">
            <path className={styles.ghostPath} d={MOBILE_PATH} />
            <path className={styles.livePath} d={MOBILE_PATH} />
          </svg>

          <ol className={styles.steps}>
            {steps.map((step, i) => (
              <li key={step.title} className={styles.step} style={vars({ n: i, at: (i * 2 + 1) / 10 })}>
                <span className={styles.node} aria-hidden="true" />
                <Reveal className={`reveal ${styles.card}`} delay={i * 80}>
                  <div className={styles.cardTop}>
                    <span className={`hand ${styles.num}`} aria-hidden="true">
                      {pad2(i + 1)}
                    </span>
                    <Doodle name={step.doodle} className={styles.doodle} strokeWidth={5} />
                  </div>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <p className={styles.stepBody}>{step.body}</p>
                  <p className={`pen ${styles.stepNote}`} aria-hidden="true">
                    {step.note}
                  </p>
                </Reveal>
              </li>
            ))}
          </ol>
          <p className={`pen ${styles.loopNote}`} aria-hidden="true">
            (it's never a straight line)
          </p>
        </div>
      </div>
      <TitleBlock sheet="04" title="Process" className={styles.titleblock} />
    </Sheet>
  );
}
