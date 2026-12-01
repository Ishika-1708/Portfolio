import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, SquareTerminal, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { useTerminal } from "../context/TerminalContext";
import { useActiveSection } from "../hooks/useActiveSection";
import { NAV_ITEMS } from "../data/navigation";
import styles from "./Navbar.module.css";

// Every homepage section in order, mapped to the nav item it belongs under.
const PAGE_SECTIONS = [
  { id: "home", nav: "home" },
  { id: "work", nav: "work" },
  { id: "skills", nav: "skills" },
  { id: "about", nav: "about" },
  { id: "experience", nav: "about" },
  { id: "exploring", nav: "about" },
  { id: "playground", nav: null },
  { id: "contact", nav: "contact" },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const onHome = pathname === "/";
  const onCaseStudy = pathname.startsWith("/work/");
  const activeSection = useActiveSection(PAGE_SECTIONS, onHome);
  // The menu remembers the path it was opened on, so any navigation (including Back) closes it
  // without needing an effect.
  const [menuOpenOn, setMenuOpenOn] = useState(null);
  const menuOpen = menuOpenOn === pathname;
  const setMenuOpen = (next) =>
    setMenuOpenOn((current) => {
      const open = typeof next === "function" ? next(current === pathname) : next;
      return open ? pathname : null;
    });
  const [scrolled, setScrolled] = useState(false);
  const { openTerminal } = useTerminal();
  const menuButton = useRef(null);
  const panel = useRef(null);
  const progress = useRef(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 8);
      // Reading progress: written straight to the DOM so scrolling never re-renders React.
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.current?.style.setProperty("--progress", max > 0 ? String(window.scrollY / max) : "0");
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Mobile menu: Escape closes, focus moves into the panel, body scroll locks.
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") {
        setMenuOpenOn(null);
        menuButton.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    panel.current?.querySelector("a")?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const isActive = (id) => (onHome ? activeSection === id : id === "work" && onCaseStudy);
  const hrefFor = (id) => (id === "home" ? "/#home" : `/#${id}`);

  const links = (onNavigate) =>
    NAV_ITEMS.map((item) => (
      <li key={item.id}>
        <Link
          to={hrefFor(item.id)}
          className={styles.link}
          aria-current={isActive(item.id) ? (onHome ? "location" : "page") : undefined}
          onClick={onNavigate}
        >
          {item.label}
        </Link>
      </li>
    ));

  return (
    <header className={`${styles.bar} ${scrolled ? styles.scrolled : ""}`}>
      <nav className={`container ${styles.inner}`} aria-label="Primary">
        <Link to="/#home" className={styles.wordmark} aria-label="Ishika Shukla, home">
          <span className={styles.mark} aria-hidden="true">
            IS
          </span>
          <span className={styles.name}>Ishika Shukla</span>
        </Link>

        <ul className={styles.links}>{links()}</ul>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.iconButton}
            onClick={openTerminal}
            aria-label="Open developer terminal (Ctrl + K)"
            title="Terminal (Ctrl + K)"
          >
            <SquareTerminal size={18} aria-hidden="true" />
          </button>
          <ThemeToggle />
          <button
            ref={menuButton}
            type="button"
            className={`${styles.iconButton} ${styles.menuButton}`}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <div id="mobile-menu" ref={panel} className={styles.mobilePanel} data-open={menuOpen} hidden={!menuOpen}>
        <ul className={`container ${styles.mobileLinks}`}>{links(() => setMenuOpen(false))}</ul>
      </div>
      <span ref={progress} className={styles.progress} aria-hidden="true" />
    </header>
  );
}
