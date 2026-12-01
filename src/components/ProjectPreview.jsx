import { Search } from "lucide-react";
import { useInView } from "../hooks/useInView";
import styles from "./ProjectPreview.module.css";

/**
 * Project imagery.
 *  - If the project has real screenshots, show the first one.
 *  - Otherwise render a CSS/SVG mockup that sketches the *kind* of interface, labelled
 *    "Illustrative preview". Mockups intentionally contain no numbers or data values
 *    so they can't be read as real results.
 */
export default function ProjectPreview({ project, size = "card" }) {
  const shot = project.screenshots?.[0];
  // Mockups animate only while on screen, so off-screen previews cost nothing.
  const [liveRef, live] = useInView({ once: false, threshold: 0.25, rootMargin: "0px" });

  if (shot) {
    return (
      <div className={`${styles.preview} ${styles[size]}`}>
        <img src={shot.src} alt={shot.alt} loading="lazy" decoding="async" className={styles.shot} />
      </div>
    );
  }

  const Mock = MOCKS[project.preview] ?? GenericMock;
  return (
    <div
      ref={liveRef}
      data-live={live}
      className={`${styles.preview} ${styles[size]}`}
      role="img"
      aria-label={`Illustrative preview of ${project.title}. Not a real screenshot.`}
    >
      <div className={styles.window} aria-hidden="true" data-preview-window>
        <div className={styles.chrome}>
          <span />
          <span />
          <span />
        </div>
        <div className={styles.body}>
          <Mock />
        </div>
      </div>
      <span className={styles.badge}>Illustrative preview</span>
    </div>
  );
}

function SearchMock() {
  return (
    <div className={styles.search}>
      <div className={styles.searchBar}>
        <Search size={12} />
        <span className={styles.typed} />
        <span className={styles.cursor} />
      </div>
      {[72, 58, 66].map((w, i) => (
        <div key={i} className={styles.result} style={{ "--i": i }}>
          <span className={styles.avatar} />
          <div className={styles.resultText}>
            <span className={`${styles.line} ${styles.strong}`} style={{ width: `${w * 0.55}%` }} />
            <span className={styles.line} style={{ width: `${w}%` }} />
          </div>
          <span className={styles.tag} />
        </div>
      ))}
    </div>
  );
}

function SolarMock() {
  const bars = [40, 58, 72, 86, 80, 64, 46];
  return (
    <div className={styles.solar}>
      <div className={styles.form}>
        {[0, 1, 2].map((i) => (
          <div key={i} className={styles.field}>
            <span className={styles.line} style={{ width: "50%" }} />
            <span className={styles.input} />
          </div>
        ))}
        <span className={styles.cta} />
      </div>
      <div className={styles.panels}>
        <div className={styles.chartPanel}>
          {bars.map((h, i) => (
            <span key={i} className={styles.bar} style={{ height: `${h}%`, "--i": i }} />
          ))}
        </div>
        <div className={styles.miniRow}>
          <span className={styles.mini} />
          <span className={styles.mini} />
        </div>
      </div>
    </div>
  );
}

function AeroMock() {
  return (
    <div className={styles.aero}>
      <div className={styles.aeroMain}>
        <span className={styles.sweep} />
        <svg viewBox="0 0 200 120" className={styles.aircraft}>
          <g fill="none" stroke="currentColor" strokeWidth="1">
            <path d="M100 12 L106 46 L172 70 L172 78 L106 66 L104 96 L120 106 L120 111 L100 106 L80 111 L80 106 L96 96 L94 66 L28 78 L28 70 L94 46 Z" />
            <ellipse cx="100" cy="62" rx="74" ry="10" opacity="0.25" />
            <ellipse cx="100" cy="62" rx="40" ry="44" opacity="0.15" />
          </g>
        </svg>
      </div>
      <div className={styles.aeroSide}>
        {[0, 1, 2].map((i) => (
          <svg key={i} viewBox="0 0 100 30" className={styles.spark} preserveAspectRatio="none" style={{ "--i": i }}>
            <path
              d={
                [
                  "M0 20 Q15 8 30 16 T60 12 T100 18",
                  "M0 14 Q20 24 40 14 T70 18 T100 10",
                  "M0 22 Q25 18 45 20 T75 8 T100 14",
                ][i]
              }
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            />
          </svg>
        ))}
      </div>
    </div>
  );
}

function WindMock() {
  return (
    <div className={styles.wind}>
      <div className={styles.legend}>
        <span className={styles.key} />
        <span className={styles.line} style={{ width: 40 }} />
        <span className={`${styles.key} ${styles.keyAlt}`} />
        <span className={styles.line} style={{ width: 40 }} />
      </div>
      <svg viewBox="0 0 300 120" className={styles.windChart} preserveAspectRatio="none">
        <g stroke="currentColor" opacity="0.15">
          {[20, 50, 80, 110].map((y) => (
            <line key={y} x1="0" x2="300" y1={y} y2={y} />
          ))}
        </g>
        <g className={styles.drawGroup}>
          <path
            className={styles.forecast}
            d="M0 80 C30 60 50 40 80 50 S130 90 160 70 S220 30 250 45 S290 70 300 60"
            fill="none"
            strokeWidth="2"
          />
          <path
            className={styles.actual}
            d="M0 88 C30 72 55 30 85 42 S125 100 160 82 S215 20 250 38 S285 82 300 72"
            fill="none"
            strokeWidth="2"
            strokeDasharray="4 4"
          />
        </g>
        <line className={styles.scrub} x1="0" x2="0" y1="8" y2="116" />
      </svg>
      <div className={styles.miniRow}>
        <span className={styles.mini} />
        <span className={styles.mini} />
        <span className={styles.mini} />
      </div>
    </div>
  );
}

function IdsMock() {
  return (
    <div className={styles.ids}>
      <div className={styles.matrix}>
        {Array.from({ length: 16 }).map((_, i) => (
          <span key={i} className={styles.cell} data-diag={i % 5 === 0} style={{ "--i": i }} />
        ))}
      </div>
      <div className={styles.idsSide}>
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className={styles.row} style={{ "--i": i }}>
            <span className={styles.dot} data-kind={i % 2} />
            <span className={styles.line} style={{ width: `${70 - i * 10}%` }} />
          </div>
        ))}
      </div>
    </div>
  );
}

function ChainMock() {
  return (
    <div className={styles.chain}>
      <pre className={styles.code}>
        <span className={styles.scan} />
        <span className={styles.kw}>contract</span> Registry {"{"}
        {"\n  "}
        <span className={styles.kw}>mapping</span>(address =&gt; <span className={styles.ty}>uint</span>) balances;
        {"\n  "}
        <span className={styles.ty}>uint</span>[] entries;
        {"\n\n  "}
        <span className={styles.kw}>function</span> add(<span className={styles.ty}>uint</span> v){" "}
        <span className={styles.kw}>public</span> {"{"}
        {"\n    "}entries.push(v);
        {"\n  }"}
        {"\n}"}
      </pre>
      <div className={styles.blocks}>
        {[0, 1, 2].map((i) => (
          <span key={i} className={styles.block} style={{ "--i": i }} />
        ))}
      </div>
    </div>
  );
}

function GenericMock() {
  return <div className={styles.generic} />;
}

const MOCKS = { search: SearchMock, solar: SolarMock, aero: AeroMock, wind: WindMock, ids: IdsMock, chain: ChainMock };
