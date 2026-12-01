import { useState, type FormEvent } from "react";
import { Sheet } from "../components/Sheet";
import { HandTitle, Kicker, Reveal, TitleBlock } from "../components/Type";
import { RotatingBadge } from "../components/RotatingBadge";
import { Tick } from "../components/Scribbles";
import { useCountdown } from "../hooks/useCountdown";
import { site } from "../content";
import { pad2, vars } from "../lib/utils";
import styles from "./Launch.module.css";

const LAUNCH = new Date(site.launchDate);
const UNITS = ["days", "hours", "minutes", "seconds"] as const;

function Countdown() {
  const left = useCountdown(LAUNCH);
  return (
    <div className={styles.countdown} role="timer" aria-label="Time until launch">
      {UNITS.map((unit, i) => (
        <div key={unit} className={styles.unit}>
          <span className={styles.digits}>
            {/* keyed by value so each change replays the tick animation */}
            <span key={left[unit]} className={styles.value}>
              {pad2(left[unit])}
            </span>
          </span>
          <span className={styles.unitLabel}>{unit}</span>
          {i < UNITS.length - 1 && <span className={styles.colon} aria-hidden="true" />}
        </div>
      ))}
      {left.done && <p className={`pen ${styles.live}`}>…and we're live.</p>}
    </div>
  );
}

/**
 * Same behaviour as the original form: front-end only, nothing is sent or
 * stored. Connect a mailing-list provider before relying on it.
 */
function NotifyForm() {
  const [email, setEmail] = useState<string | null>(null);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const value = String(new FormData(e.currentTarget).get("email") ?? "").trim();
    if (value) setEmail(value);
  };

  return (
    <div className={styles.notify}>
      {email ? (
        <div className={styles.thanks}>
          <Tick className={styles.thanksTick} />
          <button type="button" className={styles.reset} onClick={() => setEmail(null)}>
            use a different email
          </button>
        </div>
      ) : (
        <form className={styles.form} onSubmit={onSubmit}>
          <label htmlFor="notify-email" className={`pen ${styles.formLabel}`}>
            Want a nudge on launch day?
          </label>
          <div className={styles.field}>
            <input
              id="notify-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="your@email.com"
              className={styles.input}
            />
            <button type="submit" className="btn btn--lime btn--on-dark" data-cursor="ping!">
              Notify me
            </button>
          </div>
        </form>
      )}
      <p role="status" className={styles.status}>
        {email && (
          <>
            Lovely — we'll nudge <b>{email}</b> when we launch.
          </>
        )}
      </p>
    </div>
  );
}

export function Launch() {
  return (
    <Sheet id="launch" index="06" label="Launch" tone="ink" tabX="64%" bodyClassName={styles.body}>
      <div className={`${styles.sun} halftone`} data-speed="0.14" aria-hidden="true" />
      <div className={styles.inner}>
        <Kicker index="06">Status — work in progress</Kicker>

        <div className={styles.headRow}>
          <Reveal className={`slap ${styles.soon}`} style={vars({ r: "-7deg" })} delay={200}>
            Coming soon
          </Reveal>
          <HandTitle id="launch-title" text="Something great is being built." className={styles.title} />
        </div>

        <Reveal as="p" className={`reveal ${styles.sub}`} delay={250}>
          We're working behind the scenes to bring you something exceptional.
        </Reveal>

        <Reveal className={`reveal ${styles.timerWrap}`} delay={350}>
          <Countdown />
          <p className={styles.date}>
            <span>T-minus to</span> 01.01.2027 · 00:00
          </p>
        </Reveal>

        <Reveal className="reveal" delay={450}>
          <NotifyForm />
        </Reveal>
      </div>

      <span className={styles.badge}>
        <RotatingBadge text="Under construction · mind the dust · ">
          wip
        </RotatingBadge>
      </span>
      <TitleBlock sheet="06" title="Launch" className={styles.titleblock} />
    </Sheet>
  );
}
