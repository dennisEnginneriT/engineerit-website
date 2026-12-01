import { useEffect, useRef } from "react";
import { useMediaQuery, useReducedMotion } from "../hooks/useMedia";
import styles from "./Cursor.module.css";

const INTERACTIVE = "[data-cursor], a, button, summary, label, [role='button']";

/**
 * A precise dot plus a trailing ring that inverts whatever it passes over.
 * Elements can set `data-cursor="label"` to show a marker note in the ring.
 * Only for fine pointers with motion allowed; touch keeps the system cursor.
 */
export function Cursor() {
  const fine = useMediaQuery("(hover: hover) and (pointer: fine)");
  const reduced = useReducedMotion();
  const enabled = fine && !reduced;
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!enabled || !dot || !ring || !label) return;

    const root = document.documentElement;
    root.classList.add("has-cursor");
    let x = -100;
    let y = -100;
    let rx = -100;
    let ry = -100;
    let raf = 0;

    const loop = () => {
      rx += (x - rx) * 0.2;
      ry += (y - ry) * 0.2;
      ring.style.translate = `${rx.toFixed(1)}px ${ry.toFixed(1)}px`;
      raf = Math.abs(x - rx) + Math.abs(y - ry) > 0.3 ? requestAnimationFrame(loop) : 0;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      dot.style.translate = `${x}px ${y}px`;
      if (rx < -50) {
        rx = x;
        ry = y;
      }
      ring.dataset.hidden = dot.dataset.hidden = "";
      if (!raf) raf = requestAnimationFrame(loop);
    };

    let lastTarget: EventTarget | null = null;
    const onOver = (e: Pick<PointerEvent, "target">) => {
      lastTarget = e.target;
      const el = e.target instanceof Element ? e.target : null;
      if (el?.closest("input, textarea, select")) {
        ring.dataset.state = "text";
        label.textContent = "";
        return;
      }
      const target = el?.closest<HTMLElement>(INTERACTIVE);
      const text = target?.dataset.cursor ?? "";
      ring.dataset.state = target ? (text ? "label" : "hover") : "";
      label.textContent = text;
    };

    const onLeave = () => (ring.dataset.hidden = dot.dataset.hidden = "1");
    const onDown = () => (ring.dataset.down = "1");
    const onUp = () => {
      ring.dataset.down = "";
      // let React commit (e.g. data-cursor="open" → "close") before re-reading
      requestAnimationFrame(() => onOver({ target: lastTarget }));
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      root.classList.remove("has-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <>
      <div ref={ringRef} className={styles.ring} data-hidden="1" aria-hidden="true">
        <span ref={labelRef} className={styles.label} />
      </div>
      <div ref={dotRef} className={styles.dot} data-hidden="1" aria-hidden="true" />
    </>
  );
}
