import { Link } from "react-router-dom";
import styles from "./Button.module.css";

/**
 * One button component for links, router links and real buttons.
 *  - `to`    -> React Router <Link>
 *  - `href`  -> <a> (external links open in a new tab)
 *  - neither -> <button>
 *  - `unavailable` renders a non-interactive placeholder with an explanation, used when
 *    a destination (resume, LinkedIn...) has not been supplied yet.
 */
export default function Button({
  to,
  href,
  variant = "primary",
  size = "md",
  icon: Icon,
  iconPosition = "end",
  unavailable,
  className = "",
  children,
  external,
  ...rest
}) {
  const classes = [styles.button, styles[variant], styles[size], className].filter(Boolean).join(" ");
  const content = (
    <>
      {Icon && iconPosition === "start" && <Icon className={styles.icon} size={18} aria-hidden="true" />}
      <span>{children}</span>
      {Icon && iconPosition === "end" && <Icon className={styles.icon} size={18} aria-hidden="true" />}
    </>
  );

  if (unavailable) {
    return (
      <span className={`${classes} ${styles.unavailable}`} aria-disabled="true" title={unavailable}>
        {content}
        <span className="visually-hidden">({unavailable})</span>
      </span>
    );
  }

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    );
  }

  if (href) {
    const isExternal = external ?? /^https?:\/\//.test(href);
    return (
      <a
        href={href}
        className={classes}
        {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...rest}
      >
        {content}
        {isExternal && <span className="visually-hidden">(opens in a new tab)</span>}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...rest}>
      {content}
    </button>
  );
}
