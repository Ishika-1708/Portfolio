import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { projects } from "./src/data/projects.js";

/**
 * SEO plugin:
 *  - rewrites og:url / canonical / og:image to absolute URLs when VITE_SITE_URL is set
 *  - emits robots.txt and sitemap.xml at build time
 */
function seo(siteUrl) {
  const base = siteUrl ? siteUrl.replace(/\/$/, "") : null;
  const routes = ["/", "/privacy", "/terms", ...projects.map((p) => `/work/${p.slug}`)];

  return {
    name: "portfolio-seo",
    transformIndexHtml(html) {
      if (!base) return html;
      return html
        .replaceAll('content="/og-image.png"', `content="${base}/og-image.png"`)
        .replace(
          "</head>",
          `    <link rel="canonical" href="${base}/" />\n    <meta property="og:url" content="${base}/" />\n  </head>`,
        );
    },
    generateBundle() {
      const robots = ["User-agent: *", "Allow: /", base ? `Sitemap: ${base}/sitemap.xml` : null].filter(Boolean).join("\n");
      this.emitFile({ type: "asset", fileName: "robots.txt", source: robots + "\n" });
      if (base) {
        const urls = routes.map((r) => `  <url><loc>${base}${r === "/" ? "/" : r}</loc></url>`).join("\n");
        this.emitFile({
          type: "asset",
          fileName: "sitemap.xml",
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
        });
      }
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "VITE_");
  return {
    plugins: [react(), seo(env.VITE_SITE_URL)],
  };
});
