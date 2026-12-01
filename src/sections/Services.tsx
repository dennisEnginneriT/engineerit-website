import { useEffect, useId, useRef, useState, type RefObject } from "react";
import { Sheet } from "../components/Sheet";
import { HandTitle, Kicker, Reveal, TitleBlock } from "../components/Type";
import { ArrowDown, Tick, Underline } from "../components/Scribbles";
import { Doodle } from "../components/Doodle";
import { BlueprintCard } from "./BlueprintCard";
import { services, type DoodleName } from "../content";
import { useMediaQuery, useReducedMotion } from "../hooks/useMedia";
import { cx, pad2, vars } from "../lib/utils";
import styles from "./Services.module.css";

/** Lime sticker that trails the pointer over the list, showing the row's doodle. */
function useFollower(listRef: RefObject<HTMLOListElement | null>, enabled: boolean) {
  const stickerRef = useRef<HTMLDivElement>(null);
  const [doodle, setDoodle] = useState<DoodleName | null>(null);

  useEffect(() => {
    const list = listRef.current;
    const sticker = stickerRef.current;
    if (!enabled || !list || !sticker) return;
    let x = 0;
    let y = 0;
    let fx = 0;
    let fy = 0;
    let raf = 0;
    const loop = () => {
      fx += (x - fx) * 0.16;
      fy += (y - fy) * 0.16;
      const tilt = Math.max(-14, Math.min(14, (x - fx) * 0.25));
      sticker.style.translate = `${fx.toFixed(1)}px ${fy.toFixed(1)}px`;
      sticker.style.rotate = `${tilt.toFixed(1)}deg`;
      raf = Math.abs(x - fx) + Math.abs(y - fy) > 0.3 ? requestAnimationFrame(loop) : 0;
    };
    let lastTarget: Element | null = null;
    const pick = () => {
      const row = lastTarget?.closest<HTMLElement>("[data-doodle]");
      setDoodle(row && !row.hasAttribute("data-open") ? (row.dataset.doodle as DoodleName) : null);
    };
    const onMove = (e: PointerEvent) => {
      x = e.clientX + 28;
      y = e.clientY - 150;
      if (!fx && !fy) {
        fx = x;
        fy = y;
      }
      lastTarget = e.target as Element;
      pick();
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const onClick = () => requestAnimationFrame(pick);
    const onLeave = () => setDoodle(null);
    list.addEventListener("pointermove", onMove);
    list.addEventListener("click", onClick);
    list.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      list.removeEventListener("pointermove", onMove);
      list.removeEventListener("click", onClick);
      list.removeEventListener("pointerleave", onLeave);
    };
  }, [listRef, enabled]);

  return { stickerRef, doodle };
}

export function Services() {
  const [open, setOpen] = useState<number | null>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const fine = useMediaQuery("(hover: hover) and (pointer: fine)");
  const reduced = useReducedMotion();
  const { stickerRef, doodle } = useFollower(listRef, fine && !reduced);
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");

  return (
    <Sheet id="services" index="03" label="Services" tone="paper" tabX="22%" bodyClassName={styles.body}>
      <div className={styles.inner}>
        <header className={styles.head}>
          <Kicker index="03">Services — six disciplines, one team</Kicker>
          <div className={styles.headGrid}>
            <div className={styles.headText}>
              <HandTitle id="services-title" text={"What we\nengineer"} className={styles.title}>
                <Underline className={styles.underline} style={vars({ d0: 700 })} />
              </HandTitle>
              <p className={cx("pen", styles.psst)} aria-hidden="true">
                psst — open one
                <ArrowDown className={styles.psstArrow} style={vars({ d0: 900 })} />
              </p>
            </div>
            <Reveal className={`reveal ${styles.figure}`} delay={200}>
              <BlueprintCard />
            </Reveal>
          </div>
        </header>

        <ol ref={listRef} className={styles.list}>
          {services.map((service, i) => {
            const isOpen = open === i;
            const panelId = `${uid}-panel-${i}`;
            const buttonId = `${uid}-button-${i}`;
            return (
              <Reveal
                as="li"
                key={service.title}
                className={cx("reveal", styles.row, isOpen && styles.open)}
                data-doodle={service.doodle}
                data-open={isOpen ? "" : undefined}
                delay={i * 70}
              >
                <h3 className={styles.rowHeading}>
                  <button
                    id={buttonId}
                    type="button"
                    className={styles.trigger}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
                    data-cursor={isOpen ? "close" : "open"}
                  >
                    <span className={styles.num}>{pad2(i + 1)}</span>
                    <span className={styles.name}>{service.title}</span>
                    <span className={styles.tagline}>{service.tagline}</span>
                    <span className={styles.plus} aria-hidden="true" />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={styles.panel}
                  inert={!isOpen}
                >
                  <div className={styles.panelInner}>
                    <div className={styles.panelGrid}>
                      <p className={styles.body2}>{service.body}</p>
                      <div>
                        <h4 className={styles.label}>What you get</h4>
                        <ul className={styles.deliverables}>
                          {service.deliverables.map((item) => (
                            <li key={item}>
                              <Tick className={styles.tick} />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className={styles.label}>Usual toolbox</h4>
                        <ul className={styles.stack}>
                          {service.stack.map((tool) => (
                            <li key={tool}>{tool}</li>
                          ))}
                        </ul>
                        <p className={cx("pen", styles.aside)}>— {service.note}</p>
                      </div>
                      <Doodle name={service.doodle} className={styles.panelDoodle} strokeWidth={4} />
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>

      {fine && !reduced && (
        <div ref={stickerRef} className={styles.follower} data-visible={doodle ? "" : undefined} aria-hidden="true">
          {doodle && <Doodle key={doodle} name={doodle} className={styles.followerDoodle} strokeWidth={5} />}
        </div>
      )}
      <TitleBlock sheet="03" title="Services" className={styles.titleblock} />
    </Sheet>
  );
}
