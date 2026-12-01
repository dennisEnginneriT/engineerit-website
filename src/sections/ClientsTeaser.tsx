import { Link } from "react-router-dom";
import { Sheet } from "../components/Sheet";
import { HandTitle, Kicker, Reveal, TitleBlock } from "../components/Type";
import { Marquee } from "../components/Marquee";
import { ClientSticker } from "../components/ClientSticker";
import { ArrowUpRight, CircleMark } from "../components/Scribbles";
import { clients } from "../content";
import { jitter, vars } from "../lib/utils";
import styles from "./ClientsTeaser.module.css";

const half = Math.ceil(clients.length / 2);
const rows = [clients.slice(0, half), clients.slice(half)];

export function ClientsTeaser() {
  return (
    <Sheet id="clients" index="05" label="Clients" tone="paper" tabX="50%" bodyClassName={styles.body}>
      <div className={styles.halftone} data-speed="-0.1" aria-hidden="true" />
      <div className={styles.inner}>
        <Kicker index="05">Clients — selected collaborations</Kicker>
        <div className={styles.headRow}>
          <HandTitle id="clients-title" text="Who we've engineered for" className={styles.title} />
          <Reveal className={`reveal ${styles.count}`} delay={300}>
            <span className={styles.countNum}>
              {clients.length}
              <CircleMark className={styles.countRing} style={vars({ d0: 500 })} />
            </span>
            <span className="pen">brands &amp; counting</span>
          </Reveal>
        </div>
      </div>

      <div className={styles.rows}>
        {rows.map((row, r) => (
          <Marquee key={r} duration={r ? 64 : 56} reverse={r === 1} className={styles.marquee} label={r === 0 ? "Client logos" : undefined}>
            {row.map((client, i) => (
              <ClientSticker
                key={client.name}
                client={client}
                className={styles.sticker}
                style={vars({ r: `${(jitter(i + r * 7 + 1) * 5).toFixed(1)}deg`, y: `${(jitter(i * 3 + r) * 10).toFixed(0)}px` })}
                height={62}
                showLabel={false}
              />
            ))}
          </Marquee>
        ))}
      </div>

      <div className={styles.inner}>
        <Reveal className={`reveal ${styles.cta}`}>
          <Link to="/clients" className="btn btn--lime" data-cursor="all of them">
            See the full list <ArrowUpRight />
          </Link>
          <p className={`pen ${styles.ctaNote}`}>hover to pause · every sticker links to their site</p>
        </Reveal>
      </div>
      <TitleBlock sheet="05" title="Clients" className={styles.titleblock} />
    </Sheet>
  );
}
