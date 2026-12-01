/**
 * Renders the favicon PNGs and the Open Graph image from HTML/SVG using the
 * pre-installed Playwright Chromium. Run: node scripts/generate-images.mjs
 * Purely typographic: it contains no photo, so nothing here can misrepresent Ishika.
 */
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const font = (p) => readFileSync(resolve(root, "node_modules", p)).toString("base64");
const manrope = font("@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2");
const inter = font("@fontsource-variable/inter/files/inter-latin-wght-normal.woff2");
const svg = readFileSync(resolve(root, "public/favicon.svg"), "utf8").replace(/@media[^}]+}\s*}/, "");

const og = `<!doctype html><html><head><style>
@font-face{font-family:M;src:url(data:font/woff2;base64,${manrope}) format("woff2");font-weight:200 800}
@font-face{font-family:I;src:url(data:font/woff2;base64,${inter}) format("woff2");font-weight:100 900}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#F5F3EE;color:#171918;font-family:I;padding:72px 80px;display:flex;flex-direction:column;justify-content:space-between;position:relative}
.top{display:flex;align-items:center;gap:18px;font-size:24px;font-weight:600}
.mark{width:52px;height:52px}
.role{color:#5f615b;font-weight:500}
.rule{width:28px;height:1px;background:#c9c6bd}
h1{font-family:M;font-weight:800;font-size:96px;line-height:1.02;letter-spacing:-0.045em;max-width:880px}
h1 em{font-style:normal;color:#356AE6}
.foot{display:flex;justify-content:space-between;align-items:end;border-top:1px solid #171918;padding-top:24px;font-size:22px;color:#5f615b}
.foot b{color:#171918;font-weight:600}
</style></head><body>
<div class="top"><div class="mark">${svg}</div><span>Ishika Shukla</span><span class="rule"></span><span class="role">Frontend Developer</span></div>
<h1>Building <em>thoughtful</em> digital experiences.</h1>
<div class="foot"><span><b>React</b> &nbsp;/&nbsp; <b>JavaScript</b> &nbsp;/&nbsp; Responsive, interactive web apps</span><span>Portfolio</span></div>
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ deviceScaleFactor: 1 });

await page.setViewportSize({ width: 1200, height: 630 });
await page.setContent(og, { waitUntil: "load" });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: resolve(root, "public/og-image.png") });

for (const [name, size] of [["favicon-32.png", 32], ["apple-touch-icon.png", 180], ["icon-192.png", 192], ["icon-512.png", 512]]) {
  await page.setViewportSize({ width: size, height: size });
  const pad = name === "apple-touch-icon.png" ? `background:#171918` : "background:transparent";
  await page.setContent(`<body style="margin:0;${pad}"><div style="width:${size}px;height:${size}px">${svg.replace("<svg ", `<svg width="${size}" height="${size}" `)}</div></body>`);
  await page.screenshot({ path: resolve(root, "public", name), omitBackground: name !== "apple-touch-icon.png" });
}

await browser.close();
console.log("Generated og-image.png and icons in /public");
