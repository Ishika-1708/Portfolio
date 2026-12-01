import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const TerminalContext = createContext(null);

/** Shared open/close state so the navbar button and the keyboard shortcut drive one terminal. */
export function TerminalProvider({ children }) {
  const [open, setOpen] = useState(false);
  const openTerminal = useCallback(() => setOpen(true), []);
  const closeTerminal = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onKey = (event) => {
      const target = event.target;
      const typing =
        target instanceof HTMLElement &&
        (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));
      // Ctrl/Cmd + K anywhere, or the backtick key when not typing in a field.
      if ((event.key === "k" || event.key === "K") && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setOpen((o) => !o);
      } else if (event.key === "`" && !typing && !event.metaKey && !event.ctrlKey && !event.altKey) {
        event.preventDefault();
        setOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const value = useMemo(() => ({ open, openTerminal, closeTerminal }), [open, openTerminal, closeTerminal]);
  return <TerminalContext.Provider value={value}>{children}</TerminalContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useTerminal() {
  const ctx = useContext(TerminalContext);
  if (!ctx) throw new Error("useTerminal must be used inside TerminalProvider");
  return ctx;
}
