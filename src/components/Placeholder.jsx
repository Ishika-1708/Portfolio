import { CircleDashed } from "lucide-react";
import styles from "./Placeholder.module.css";

/**
 * A visible, clearly-labelled stand-in for content that hasn't been supplied.
 * Intentionally looks unfinished so it can never be mistaken for real content.
 */
export default function Placeholder({ children, inline = false, className = "" }) {
  const Tag = inline ? "span" : "div";
  return (
    <Tag className={`${styles.placeholder} ${inline ? styles.inline : ""} ${className}`}>
      <CircleDashed size={14} aria-hidden="true" />
      <span>{children}</span>
    </Tag>
  );
}
