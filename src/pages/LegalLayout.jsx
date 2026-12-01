import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import styles from "./LegalLayout.module.css";

export default function LegalLayout({ title, updated, children }) {
  return (
    <article className={`container-narrow ${styles.page}`} aria-labelledby="legal-title">
      <Link to="/" className={styles.back}>
        <ArrowLeft size={16} aria-hidden="true" /> Back to home
      </Link>
      <h1 id="legal-title" className={styles.title}>
        {title}
      </h1>
      <p className={styles.updated}>Last updated {updated}</p>
      <div className={styles.prose}>{children}</div>
    </article>
  );
}
