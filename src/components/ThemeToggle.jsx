import { Moon, Sun } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import styles from "./ThemeToggle.module.css";

export default function ThemeToggle({ className = "" }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";
  return (
    <button
      type="button"
      className={`${styles.toggle} ${className}`}
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      title={isDark ? "Light theme" : "Dark theme"}
    >
      <Sun size={18} aria-hidden="true" className={`${styles.icon} ${isDark ? styles.hidden : ""}`} />
      <Moon size={18} aria-hidden="true" className={`${styles.icon} ${isDark ? "" : styles.hidden}`} />
    </button>
  );
}
