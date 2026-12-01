import DecodeText from "./DecodeText";
import { useInView } from "../hooks/useInView";
import styles from "./SectionHeader.module.css";

/**
 * Editorial section heading: numbered label that decodes into place, a title that wipes up into
 * view, an oversized outlined section number behind it, and optional supporting copy.
 */
export default function SectionHeader({ index, label, title, subtitle, id, children, align = "split" }) {
  const [ref, inView] = useInView();
  return (
    <header ref={ref} className={`${styles.header} ${styles[align]}`} data-inview={inView}>
      {index && (
        <span className={styles.watermark} aria-hidden="true">
          {index}
        </span>
      )}
      <div className={styles.titleBlock}>
        <p className={`eyebrow ${styles.label}`}>
          {index && <span className={styles.index}>{index}</span>}
          <DecodeText text={label} />
        </p>
        <h2 id={id} className={styles.title}>
          <span className={styles.titleInner}>{title}</span>
        </h2>
      </div>
      {(subtitle || children) && (
        <div className={styles.aside}>
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
          {children}
        </div>
      )}
    </header>
  );
}
