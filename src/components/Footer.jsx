import { Link } from "react-router-dom";
import { ArrowUp, Mail } from "lucide-react";
import { profile } from "../data/profile";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { NAV_ITEMS } from "../data/navigation";
import styles from "./Footer.module.css";

const YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.brand}>
          <p className={styles.name}>Ishika Shukla</p>
          <p className={styles.role}>Frontend Developer. React, JavaScript.</p>
        </div>

        <nav aria-label="Footer" className={styles.col}>
          <p className="eyebrow">Sections</p>
          <ul>
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <Link to={`/#${item.id}`}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.col}>
          <p className="eyebrow">Elsewhere</p>
          <ul>
            <li>
              <a href={profile.github} target="_blank" rel="noopener noreferrer">
                <GitHubIcon size={16} /> GitHub
              </a>
            </li>
            <li>
              {profile.linkedin ? (
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                  <LinkedInIcon size={16} /> LinkedIn
                </a>
              ) : (
                <span className={styles.missing}>
                  <LinkedInIcon size={16} /> LinkedIn (link to be added)
                </span>
              )}
            </li>
            <li>
              {profile.email ? (
                <a href={`mailto:${profile.email}`}>
                  <Mail size={16} aria-hidden="true" /> Email
                </a>
              ) : (
                <span className={styles.missing}>
                  <Mail size={16} aria-hidden="true" /> Email (to be added)
                </span>
              )}
            </li>
          </ul>
        </div>

        <div className={styles.col}>
          <p className="eyebrow">Site</p>
          <ul>
            <li>
              <Link to="/privacy">Privacy Policy</Link>
            </li>
            <li>
              <Link to="/terms">Terms and Conditions</Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="container">
        <div className={styles.bottom}>
          <p>© {YEAR} Ishika Shukla. Built with React and Vite.</p>
          <a href="#top" className={styles.top}>
            Back to top <ArrowUp size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
