import styles from "./Marquee.module.css";

const ITEMS = [
  "React",
  "JavaScript",
  "HTML5",
  "CSS3",
  "Vite",
  "React Router",
  "REST APIs",
  "FastAPI",
  "Python",
  "Web3.js",
  "Git",
];

/**
 * A slanted, continuously scrolling band of the stack I work with. The list is rendered twice
 * so the loop is seamless; the copy is hidden from assistive tech. Pauses on hover, and is a
 * static, wrapping list under reduced motion.
 */
export default function Marquee() {
  const row = (hidden) => (
    <ul className={styles.track} aria-hidden={hidden || undefined}>
      {ITEMS.map((item, i) => (
        <li key={item} className={i % 2 ? styles.outline : undefined}>
          {item}
          <span className={styles.sep} aria-hidden="true" />
        </li>
      ))}
    </ul>
  );

  return (
    <div className={styles.wrap}>
      <div className={styles.band} role="region" aria-label="Technologies I work with">
        <div className={styles.inner}>
          {row(false)}
          {row(true)}
        </div>
      </div>
    </div>
  );
}
