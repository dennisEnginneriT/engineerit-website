import { Sheet } from "../components/Sheet";
import { Kicker, Reveal, TitleBlock } from "../components/Type";
import { Marquee } from "../components/Marquee";
import { Spark, Squiggle } from "../components/Scribbles";
import { principles, ticker } from "../content";
import { pad2, vars } from "../lib/utils";
import styles from "./Manifesto.module.css";

/** A struck-out piece of jargon followed by the plain-English correction. */
function Fix({ from, to, at }: { from: string; to: string; at: number }) {
  return (
    <span className={styles.fix}>
      <span className={`strike ${styles.from}`} style={vars({ d: at })}>
        {from}
      </span>{" "}
      <span className={`hand ${styles.to}`}>
        <span className="w" style={vars({ d: at + 380 })}>
          {to}
        </span>
      </span>
    </span>
  );
}

function TickerBand() {
  return (
    <div className={styles.band}>
      <Marquee duration={34} label="What we do">
        {ticker.map((item) => (
          <span key={item} className={styles.bandItem}>
            {item}
            <Spark className={styles.bandSpark} />
          </span>
        ))}
      </Marquee>
    </div>
  );
}

export function Manifesto() {
  return (
    <Sheet id="manifesto" index="02" label="Manifesto" tone="lime" before={<TickerBand />} bodyClassName={styles.body}>
      <div className={styles.inner}>
        <Kicker index="02">Manifesto — what we believe</Kicker>
        <h2 id="manifesto-title" className="sr-only">
          Manifesto
        </h2>

        <Reveal className="wipe">
          <p className="sr-only">
            We're engineers. We build data platforms, pipelines and software — and we make them boringly reliable.
          </p>
          <p className={styles.big} aria-hidden="true">
            We're <Fix from="a full-service digital transformation partner" to="engineers." at={150} /> We build{" "}
            <Fix from="synergistic, AI-powered solutions" to="data platforms, pipelines & software" at={650} /> — and
            we make them <Fix from="disruptive" to="boringly reliable." at={1150} />
          </p>
        </Reveal>

        <div className={styles.lower}>
          <Reveal as="p" className={`reveal ${styles.para}`}>
            Behind every slick dashboard, clever model or smooth app is a lot of unglamorous plumbing. That's our
            favourite part. We design it carefully, build it properly and leave it documented — so it keeps working
            long after launch day.
          </Reveal>

          <Reveal className={`slap ${styles.rules}`} style={vars({ r: "-2.5deg" })} delay={150}>
            <span className={`tape ${styles.rulesTape}`} aria-hidden="true" />
            <h3 className={styles.rulesTitle}>House rules</h3>
            <ol>
              {principles.map((rule, i) => (
                <li key={rule}>
                  <span className={styles.ruleNum}>{pad2(i + 1)}</span>
                  {rule}
                </li>
              ))}
            </ol>
            <Squiggle className={styles.rulesSquiggle} />
          </Reveal>
        </div>
      </div>
      <TitleBlock sheet="02" title="Manifesto" className={styles.titleblock} />
    </Sheet>
  );
}
