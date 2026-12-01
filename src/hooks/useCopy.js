import { useCallback, useEffect, useRef, useState } from "react";

/** Copy text to the clipboard. Returns [status, copy] where status is "idle" | "copied" | "error". */
export function useCopy(resetMs = 2200) {
  const [status, setStatus] = useState("idle");
  const timer = useRef();

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = useCallback(
    async (text) => {
      clearTimeout(timer.current);
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(text);
        } else {
          // Fallback for older browsers / non-secure contexts
          const area = document.createElement("textarea");
          area.value = text;
          area.setAttribute("readonly", "");
          area.style.position = "fixed";
          area.style.opacity = "0";
          document.body.appendChild(area);
          area.select();
          const ok = document.execCommand("copy");
          area.remove();
          if (!ok) throw new Error("copy failed");
        }
        setStatus("copied");
      } catch {
        setStatus("error");
      }
      timer.current = setTimeout(() => setStatus("idle"), resetMs);
    },
    [resetMs],
  );

  return [status, copy];
}
