import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { X } from "lucide-react";
import { useTerminal } from "../context/TerminalContext";
import { profile } from "../data/profile";
import { projects } from "../data/projects";
import { skillGroups } from "../data/skills";
import styles from "./DeveloperTerminal.module.css";

/**
 * Every command reads from the same data files the page renders, so the terminal can
 * never drift from the site's real content.
 */
const COMMANDS = {
  help: { desc: "List available commands" },
  about: { desc: "Who I am" },
  projects: { desc: "List projects (projects <number> opens one)" },
  skills: { desc: "Skills by category" },
  contact: { desc: "How to reach me" },
  github: { desc: "My GitHub profile" },
  clear: { desc: "Clear the terminal" },
};

function run(input, navigate, close) {
  const [cmd, ...args] = input.trim().split(/\s+/);
  const name = cmd?.toLowerCase();

  switch (name) {
    case "":
    case undefined:
      return [];
    case "help":
      return [
        { t: "muted", v: "Available commands:" },
        ...Object.entries(COMMANDS).map(([k, { desc }]) => ({ t: "row", k, v: desc })),
        { t: "muted", v: "Tip: Up and Down arrows recall history. Tab completes. Esc closes." },
      ];
    case "about":
      return [
        { t: "strong", v: `${profile.name}, ${profile.role}` },
        { t: "text", v: profile.intro },
        { t: "text", v: `${profile.study}.` },
      ];
    case "projects": {
      if (args[0]) {
        const p = projects.find((x) => x.number === args[0].padStart(2, "0") || x.slug === args[0].toLowerCase());
        if (!p)
          return [{ t: "error", v: `No project "${args[0]}". Try a number from 01 to ${projects.at(-1).number}.` }];
        setTimeout(() => {
          close();
          navigate(`/work/${p.slug}`);
        }, 250);
        return [{ t: "muted", v: `Opening ${p.title}...` }];
      }
      return [
        ...projects.map((p) => ({ t: "row", k: p.number, v: `${p.title}  [${p.status}]` })),
        { t: "muted", v: 'Type "projects 01" to open a case study.' },
      ];
    }
    case "skills":
      return skillGroups.flatMap((g) => [
        { t: "strong", v: g.label },
        { t: "text", v: g.skills.map((s) => s.name).join(", ") },
      ]);
    case "contact":
      return [
        { t: "row", k: "email", v: profile.email ?? "(not added yet)" },
        { t: "link", k: "github", v: profile.github },
        profile.linkedin
          ? { t: "link", k: "linkedin", v: profile.linkedin }
          : { t: "row", k: "linkedin", v: "(not added yet)" },
        { t: "muted", v: "Or use the contact form at the bottom of the page." },
      ];
    case "github":
      return [{ t: "link", k: "github", v: profile.github }];
    case "clear":
      return null; // sentinel
    default:
      return [{ t: "error", v: `Command not found: ${cmd}. Type "help" to see what's available.` }];
  }
}

const WELCOME = [
  { t: "strong", v: "Ishika Shukla, portfolio terminal" },
  { t: "muted", v: 'Type "help" to get started.' },
];

/** Printed once, line by line, the first time the terminal opens. Counts come from the real data. */
const BOOT = [
  { t: "muted", v: "> mounting portfolio shell" },
  { t: "muted", v: `> loaded ${projects.length} projects` },
  {
    t: "muted",
    v: `> loaded ${skillGroups.reduce((n, g) => n + g.skills.length, 0)} skills in ${skillGroups.length} groups`,
  },
  { t: "ok", v: "> ready" },
];

export default function DeveloperTerminal() {
  const { open, closeTerminal } = useTerminal();
  const dialogRef = useRef(null);
  const inputRef = useRef(null);
  const outputRef = useRef(null);
  const [lines, setLines] = useState([]);
  const booted = useRef(false);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState([]);
  const [cursor, setCursor] = useState(-1);
  const navigate = useNavigate();

  // Sync React state with the native <dialog>, which provides focus trapping and Escape handling.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      // showModal() focuses the first focusable element (the close button); move focus to the prompt right away.
      inputRef.current?.focus();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // First open: type out the boot log, then the welcome. Instant under reduced motion.
  useEffect(() => {
    if (!open || booted.current) return undefined;
    booted.current = true;
    const all = [...BOOT, ...WELCOME];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const t = setTimeout(() => setLines(all), 0);
      return () => clearTimeout(t);
    }
    const timers = all.map((line, i) => setTimeout(() => setLines((l) => [...l, line]), 140 + i * 160));
    return () => timers.forEach(clearTimeout);
  }, [open]);

  useEffect(() => {
    outputRef.current?.scrollTo({ top: outputRef.current.scrollHeight });
  }, [lines]);

  const submit = (e) => {
    e.preventDefault();
    const input = value;
    const result = run(input, navigate, closeTerminal);
    setValue("");
    setCursor(-1);
    if (input.trim()) setHistory((h) => [input, ...h].slice(0, 50));
    if (result === null) {
      setLines([]);
      return;
    }
    setLines((l) => [...l, { t: "input", v: input }, ...result]);
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      const next = Math.min(cursor + 1, history.length - 1);
      if (history[next] !== undefined) {
        setCursor(next);
        setValue(history[next]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = cursor - 1;
      setCursor(Math.max(next, -1));
      setValue(next >= 0 ? history[next] : "");
    } else if (e.key === "Tab") {
      const partial = value.trim().toLowerCase();
      const match = partial && Object.keys(COMMANDS).find((c) => c.startsWith(partial));
      if (match) {
        e.preventDefault();
        setValue(match);
      }
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      setLines([]);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby="terminal-title"
      onClose={closeTerminal}
      onCancel={closeTerminal}
      onClick={(e) => {
        if (e.target === dialogRef.current) closeTerminal(); // backdrop click
      }}
    >
      <div className={styles.window}>
        <div className={styles.bar}>
          <h2 id="terminal-title" className={styles.title}>
            <span aria-hidden="true">~/ishika</span>
            <span className="visually-hidden">Developer terminal</span>
          </h2>
          <span className={styles.hint} aria-hidden="true">
            Ctrl K or ` to toggle
          </span>
          <button type="button" className={styles.close} onClick={closeTerminal} aria-label="Close terminal">
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        <div
          ref={outputRef}
          className={styles.output}
          role="log"
          aria-live="polite"
          aria-label="Terminal output"
          onClick={() => inputRef.current?.focus()}
        >
          {lines.map((line, i) => (
            <Line key={i} line={line} />
          ))}
        </div>

        <form className={styles.prompt} onSubmit={submit}>
          <label htmlFor="terminal-input" className={styles.ps1}>
            <span aria-hidden="true">$</span>
            <span className="visually-hidden">Command</span>
          </label>
          <input
            id="terminal-input"
            ref={inputRef}
            className={styles.input}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={onKeyDown}
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck="false"
            enterKeyHint="go"
          />
        </form>
      </div>
    </dialog>
  );
}

function Line({ line }) {
  switch (line.t) {
    case "input":
      return (
        <p className={styles.echo}>
          <span aria-hidden="true">$ </span>
          {line.v}
        </p>
      );
    case "row":
      return (
        <p className={styles.row}>
          <span className={styles.key}>{line.k}</span>
          <span>{line.v}</span>
        </p>
      );
    case "link":
      return (
        <p className={styles.row}>
          <span className={styles.key}>{line.k}</span>
          <a href={line.v} target="_blank" rel="noopener noreferrer">
            {line.v.replace(/^https?:\/\//, "")}
          </a>
        </p>
      );
    default:
      return <p className={styles[line.t]}>{line.v}</p>;
  }
}
