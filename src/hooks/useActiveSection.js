import { useEffect, useState } from "react";

/**
 * Returns the nav id of the section currently being read, for nav active states.
 *
 * `sections` is the page's sections in document order, each `{ id, nav }`, where `nav` is the
 * nav item it belongs to (or null). The "current" section is the last one whose top has passed
 * a line 35% down the viewport. Scroll-based rather than IntersectionObserver, so fast jumps
 * (anchor links, scrollIntoView) can never leave a stale state behind.
 */
export function useActiveSection(sections, enabled = true) {
  const [active, setActive] = useState(sections[0]?.nav ?? null);

  useEffect(() => {
    if (!enabled) return undefined;
    let frame = 0;

    const measure = () => {
      frame = 0;
      const line = window.innerHeight * 0.35;
      let current = sections[0]?.nav ?? null;
      for (const { id, nav } of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = nav;
      }
      // At the very bottom, the last section wins even if it is short.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        current = sections.at(-1)?.nav ?? current;
      }
      setActive(current);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [sections, enabled]);

  return active;
}
