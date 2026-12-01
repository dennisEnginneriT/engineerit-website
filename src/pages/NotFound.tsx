import { Link } from "react-router-dom";
import { HandTitle, Kicker } from "../components/Type";
import { useReveal } from "../hooks/useReveal";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { vars } from "../lib/utils";
import styles from "./NotFound.module.css";

/** A broken pipe, naturally. */
function BrokenPipe() {
  const ref = useReveal<SVGSVGElement>();
  return (
    <svg ref={ref} viewBox="0 0 520 200" className={`draw ${styles.pipe}`} aria-hidden="true">
      <path className="ln" pathLength={1} d="M0 70 H190 C 200 70, 204 78, 210 86 M0 130 H180 C 192 130, 198 122, 204 114" />
      <path className="ln" pathLength={1} style={vars({ d: 300 })} d="M520 70 H330 C 320 70, 314 80, 306 90 M520 130 H336 C 326 130, 318 120, 312 110" />
      <path className="ln" pathLength={1} style={vars({ d: 600 })} d="M168 60 V140 M352 60 V140" />
      <path
        className={`ln ${styles.drip}`}
        pathLength={1}
        style={vars({ d: 900 })}
        d="M258 120 C 250 134, 250 142, 258 145 C 266 142, 266 134, 258 120 M240 170 C 236 176, 236 180, 240 182 C 244 180, 244 176, 240 170"
      />
    </svg>
  );
}

export default function NotFound() {
  useDocumentTitle("Lost — EngineeriT");
  return (
    <main id="main" tabIndex={-1} className={`${styles.page} blueprint`}>
      <div className={styles.inner}>
        <Kicker index="404">Error — page not found</Kicker>
        <p className={styles.code} aria-hidden="true">
          404
        </p>
        <BrokenPipe />
        <HandTitle as="h1" text="This pipe leads nowhere." className={styles.title} />
        <p className={styles.sub}>The page you're after has moved, or never existed. Let's get you back on the line.</p>
        <Link to="/" className="btn btn--lime btn--on-dark" data-cursor="home">
          Take me home
        </Link>
      </div>
    </main>
  );
}
