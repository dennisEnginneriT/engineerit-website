import { Sheet } from "../components/Sheet";
import { HandTitle, Kicker, Reveal } from "../components/Type";
import { ClientSticker } from "../components/ClientSticker";
import { CircleMark } from "../components/Scribbles";
import { SectionLink } from "../components/SectionLink";
import { Contact } from "../sections/Contact";
import { clients } from "../content";
import { useStickyStack } from "../hooks/useStickyStack";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { jitter, vars } from "../lib/utils";
import styles from "./Clients.module.css";

export default function Clients() {
  useDocumentTitle("Clients — EngineeriT");
  useStickyStack();

  return (
    <main id="main" tabIndex={-1}>
      <Sheet id="wall" index="05" label="Clients" tone="paper" bodyClassName={`${styles.body} dotgrid`}>
        <p className={styles.ghost} data-speed="0.15" aria-hidden="true">
          Clients
        </p>
        <div className={styles.inner}>
          <Kicker index="05">Portfolio — {clients.length} brands</Kicker>
          <div className={styles.head}>
            <h1 id="wall-title" className={`hand ${styles.title}`}>
              <span className="sr-only">Our Clients</span>
              <span aria-hidden="true">
                <HandTitle as="span" text="Our" />{" "}
                <span className={styles.ringed}>
                  <HandTitle as="span" text="Clients" delay={120} />
                  <CircleMark className={styles.circle} style={vars({ d0: 650 })} />
                </span>
              </span>
            </h1>
            <div className={styles.intro}>
              <Reveal as="p" className={`reveal ${styles.lede}`} delay={300}>
                Brands we've partnered with to deliver exceptional digital experiences.
              </Reveal>
              <Reveal as="p" className={`reveal pen ${styles.hint}`} delay={450} aria-hidden="true">
                (every sticker links to their site)
              </Reveal>
            </div>
          </div>

          <ul className={styles.wall}>
            {clients.map((client, i) => (
              <Reveal
                as="li"
                key={client.name}
                className={`slap ${styles.cell}`}
                delay={(i % 4) * 90}
              >
                <ClientSticker
                  client={client}
                  index={i}
                  height={78}
                  style={vars({ r: `${(jitter(i + 3) * 6).toFixed(1)}deg`, y: `${(jitter(i * 5) * 14).toFixed(0)}px` })}
                />
              </Reveal>
            ))}
            <Reveal as="li" className={`slap ${styles.cell}`} delay={200}>
              <SectionLink to="contact" className={styles.empty} data-cursor="hello!">
                <span className="hand">your logo here?</span>
                <span className={styles.emptyCta}>Start a project →</span>
              </SectionLink>
            </Reveal>
          </ul>
        </div>
      </Sheet>
      <Contact index="06" tabX="70%" />
    </main>
  );
}
