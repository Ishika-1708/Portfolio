import { useEffect, useState } from "react";
import { useInView } from "../hooks/useInView";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/<>{}#";

/**
 * Short label that "decodes" from random glyphs into its real text when it scrolls into view,
 * like a terminal resolving output. Screen readers always get the real text (visually hidden copy);
 * with prefers-reduced-motion the text is shown immediately.
 */
export default function DecodeText({ text, className = "", duration = 700 }) {
  const [ref, inView] = useInView();
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    if (!inView) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    let frame;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const settled = Math.floor(progress * text.length);
      setDisplay(
        text
          .split("")
          .map((ch, i) => (i < settled || ch === " " ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
          .join(""),
      );
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, text, duration]);

  return (
    <span ref={ref} className={className}>
      <span className="visually-hidden">{text}</span>
      <span aria-hidden="true">{display}</span>
    </span>
  );
}
