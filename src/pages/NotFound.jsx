import { useLocation } from "react-router-dom";
import { ArrowLeft, SquareTerminal } from "lucide-react";
import Button from "../components/Button";
import { useTerminal } from "../context/TerminalContext";
import { usePageMeta } from "../hooks/usePageMeta";
import styles from "./NotFound.module.css";

export default function NotFound() {
  const { pathname } = useLocation();
  const { openTerminal } = useTerminal();
  usePageMeta({ title: "Page not found", path: pathname, noindex: true });

  return (
    <section className={`container ${styles.page}`} aria-labelledby="nf-title">
      <p className={styles.code} aria-hidden="true">
        404
      </p>
      <h1 id="nf-title" className={styles.title}>
        This page doesn't exist.
      </h1>
      <p className={styles.text}>
        Nothing lives at <code className={styles.path}>{pathname}</code>. The link may be old, or there might be a typo
        in the address.
      </p>
      <div className={styles.actions}>
        <Button to="/" icon={ArrowLeft} iconPosition="start">
          Back to home
        </Button>
        <Button to="/#work" variant="secondary">
          See my work
        </Button>
        <Button variant="ghost" icon={SquareTerminal} iconPosition="start" onClick={openTerminal}>
          Open terminal
        </Button>
      </div>
    </section>
  );
}
