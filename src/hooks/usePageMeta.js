import { useEffect } from "react";
import { site } from "../data/profile";

function setMeta(selector, attr, value) {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

/** Per-route title, description and canonical/OG URL. */
export function usePageMeta({ title, description, path = "/", noindex = false }) {
  useEffect(() => {
    const fullTitle = title ? `${title} | Ishika Shukla` : site.title;
    const desc = description || site.description;
    document.title = fullTitle;
    setMeta('meta[name="description"]', "content", desc);
    setMeta('meta[property="og:title"]', "content", fullTitle);
    setMeta('meta[property="og:description"]', "content", desc);
    setMeta('meta[name="twitter:title"]', "content", fullTitle);
    setMeta('meta[name="twitter:description"]', "content", desc);

    let robots = document.head.querySelector('meta[name="robots"]');
    if (noindex) {
      if (!robots) {
        robots = document.createElement("meta");
        robots.name = "robots";
        document.head.appendChild(robots);
      }
      robots.content = "noindex";
    } else if (robots) {
      robots.remove();
    }

    if (site.url) {
      const url = new URL(path, site.url).toString();
      setMeta('meta[property="og:url"]', "content", url);
      setMeta('link[rel="canonical"]', "href", url);
    }
  }, [title, description, path, noindex]);
}
