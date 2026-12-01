import { useEffect, useRef, useState } from "react";
import { ArrowDownRight, Download, Mail } from "lucide-react";
import Button from "../components/Button";
import ProfilePhoto from "../components/ProfilePhoto";
import { GitHubIcon, LinkedInIcon } from "../components/BrandIcons";
import { profile } from "../data/profile";
import styles from "./Hero.module.css";

export default function Hero() {
  const socials = [
    { label: "GitHub", href: profile.github, icon: GitHubIcon },
    { label: "LinkedIn", href: profile.linkedin, icon: LinkedInIcon },
    { label: "Email", href: profile.email ? `mailto:${profile.email}` : null, icon: Mail },
  ];

  return (
    <section id="home" className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.blueprint} aria-hidden="true" />
      <Ruler />
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <p className={`${styles.status} ${styles.enter}`} style={{ "--d": "0ms" }}>
            <span className={styles.pulse} aria-hidden="true" />
            Open to frontend internships
          </p>
          <p className={`${styles.identity} ${styles.enter}`} style={{ "--d": "60ms" }}>
            <span className={styles.name}>{profile.name}</span>
            <span className={styles.sep} aria-hidden="true" />
            <span>{profile.role}</span>
          </p>

          <h1 id="hero-title" className={styles.headline} aria-label="Building thoughtful digital experiences.">
            <Word i={0}>Building</Word> <Selected i={1}>thoughtful</Selected> <Word i={2}>digital</Word>{" "}
            <Word i={3}>
              experiences<span className={styles.caret}>.</span>
            </Word>
          </h1>

          <p className={`${styles.intro} ${styles.enter}`} style={{ "--d": "520ms" }}>
            {profile.intro}
          </p>

          <div className={`${styles.ctas} ${styles.enter}`} style={{ "--d": "640ms" }}>
            <Button to="/#work" size="lg" icon={ArrowDownRight}>
              View My Projects
            </Button>
            <Button
              href={profile.resumeUrl || undefined}
              variant="secondary"
              size="lg"
              icon={Download}
              download={profile.resumeUrl ? "Ishika-Shukla-Resume.pdf" : undefined}
              external={false}
              unavailable={profile.resumeUrl ? undefined : "Resume PDF not added yet"}
            >
              Download Resume
            </Button>
          </div>

          <ul className={`${styles.socials} ${styles.enter}`} style={{ "--d": "760ms" }} aria-label="Profiles">
            {socials.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                {href ? (
                  <a
                    href={href}
                    className={styles.social}
                    {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    <Icon size={18} aria-hidden="true" />
                    <span>{label}</span>
                  </a>
                ) : (
                  <span className={`${styles.social} ${styles.socialMissing}`} title={`${label} to be added`}>
                    <Icon size={18} aria-hidden="true" />
                    <span>{label}</span>
                    <span className="visually-hidden">(to be added)</span>
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className={`${styles.media} ${styles.enter}`} style={{ "--d": "300ms" }}>
          <div className={styles.photoWrap}>
            <span className={`${styles.crop} ${styles.cropTl}`} aria-hidden="true" />
            <span className={`${styles.crop} ${styles.cropBr}`} aria-hidden="true" />
            <RotatingBadge />
            <ProfilePhoto
              priority
              caption={{ index: "Fig. 01", text: `${profile.name}, ${profile.role.toLowerCase()}` }}
            />
          </div>
          <dl className={styles.facts}>
            <div>
              <dt>Focus</dt>
              <dd>Frontend, React, JavaScript</dd>
            </div>
            <div>
              <dt>Studying</dt>
              <dd>AI and Data Science, third year</dd>
            </div>
            <div>
              <dt>Open to</dt>
              <dd>Frontend internships and entry-level roles</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}

/** A headline word that rises out of a mask on load, staggered by index. */
function Word({ i, children }) {
  return (
    <span className={styles.wordMask} aria-hidden="true">
      <span className={styles.word} style={{ "--i": i }}>
        {children}
      </span>
    </span>
  );
}

/**
 * The accent word, drawn as if selected in a design tool: dashed bounds, corner handles and a
 * live size readout. The numbers are the word's real rendered size, measured with ResizeObserver,
 * so they change as the viewport changes.
 */
function Selected({ i, children }) {
  const ref = useRef(null);
  const [size, setSize] = useState(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === "undefined") return undefined;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize({ w: Math.round(width), h: Math.round(height) });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <span className={styles.wordMask} aria-hidden="true">
      <span className={`${styles.word} ${styles.selected}`} style={{ "--i": i }}>
        <em ref={ref}>{children}</em>
        <span className={styles.bounds}>
          <span className={styles.handle} data-pos="tl" />
          <span className={styles.handle} data-pos="tr" />
          <span className={styles.handle} data-pos="bl" />
          <span className={styles.handle} data-pos="br" />
          <span className={styles.tag}>
            h1 <b>Manrope 800</b>
          </span>
          {size && (
            <span className={styles.dims}>
              {size.w} × {size.h}
            </span>
          )}
        </span>
      </span>
    </span>
  );
}

/** Design-tool ruler along the top of the hero, with ticks every 8px and labels every 80px. */
function Ruler() {
  const labels = Array.from({ length: 24 }, (_, i) => i * 80);
  return (
    <div className={styles.ruler} aria-hidden="true">
      {labels.map((n) => (
        <span key={n} style={{ left: n }}>
          {n}
        </span>
      ))}
    </div>
  );
}

/** Slowly rotating circular label on the photo frame. Static under reduced motion. */
function RotatingBadge() {
  const text = "FRONTEND DEVELOPER • REACT • JAVASCRIPT • ";
  return (
    <svg className={styles.badge} viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <path id="badge-circle" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" />
      </defs>
      <circle cx="60" cy="60" r="58" className={styles.badgeBg} />
      <g className={styles.badgeSpin}>
        <text className={styles.badgeText}>
          <textPath href="#badge-circle" textLength="276">
            {text}
          </textPath>
        </text>
      </g>
      <path className={styles.badgeArrow} d="M52 68 L68 52 M56 52 H68 V64" />
    </svg>
  );
}
