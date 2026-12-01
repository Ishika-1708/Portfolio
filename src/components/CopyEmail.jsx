import { Check, Copy, X } from "lucide-react";
import { useCopy } from "../hooks/useCopy";
import { profile } from "../data/profile";
import styles from "./CopyEmail.module.css";

/** Email address with a copy-to-clipboard button and a visible, announced confirmation. */
export default function CopyEmail() {
  const [status, copy] = useCopy();

  if (!profile.email) {
    return (
      <div className={`${styles.wrap} ${styles.missing}`}>
        <span className={styles.address}>Professional email to be added</span>
        <span className={styles.button} aria-disabled="true">
          <Copy size={16} aria-hidden="true" /> Copy
        </span>
      </div>
    );
  }

  const label = { idle: "Copy", copied: "Copied", error: "Copy failed" }[status];
  const Icon = { idle: Copy, copied: Check, error: X }[status];

  return (
    <div className={styles.wrap}>
      <a href={`mailto:${profile.email}`} className={styles.address}>
        {profile.email}
      </a>
      <button
        type="button"
        className={styles.button}
        data-status={status}
        onClick={() => copy(profile.email)}
        aria-label={status === "idle" ? `Copy email address ${profile.email}` : label}
      >
        <Icon size={16} aria-hidden="true" />
        <span>{label}</span>
      </button>
      <span className="visually-hidden" role="status">
        {status === "copied"
          ? "Email address copied to clipboard"
          : status === "error"
            ? "Could not copy. Select the address and copy it manually."
            : ""}
      </span>
    </div>
  );
}
