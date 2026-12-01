# Ishika Shukla, Frontend Developer portfolio

A personal portfolio built with React, Vite, React Router, CSS Modules and Lucide icons. No UI kit: every component is hand-built on one set of design tokens.

## Run it

```bash
npm install
cp .env.example .env   # optional: contact form + site URL
npm run dev            # http://localhost:5173
npm run build          # production build in dist/
npm run preview        # serve the build locally
npm run lint
```

Node 20.19+ or 22+ is required (Vite 8).

## Where things live

```
src/
  data/          content: profile.js, projects.js, skills.js, experience.js, exploring.js, navigation.js
  styles/        tokens.css (design system), global.css
  components/    Navbar, ThemeToggle, Footer, Button, ProjectCard, ProjectPreview,
                 DeveloperTerminal, CopyEmail, ProfilePhoto, Placeholder, SectionHeader, ...
  sections/      Hero, Projects, Skills, About, Experience, Exploring, UIPlayground, Contact
  pages/         Home, CaseStudy, Privacy, Terms, NotFound
  context/       ThemeContext (light/dark + localStorage), TerminalContext (Ctrl+K)
  hooks/         useActiveSection, usePageMeta, useCopy
  lib/           sendContact (Formspree), validateContact
public/          favicon, icons, og-image.png, _redirects (Netlify SPA fallback)
vercel.json      SPA rewrites + security headers for Vercel
```

All content comes from `src/data/`. The terminal, skills links and case studies read the same files, so they can't drift apart.

## Filling in the missing information

Nothing personal has been invented. Anything not supplied yet shows as a clearly marked placeholder (dashed outline, "to be added"). To replace them:

| What | Where |
| --- | --- |
| Profile photo | Put it at `public/images/ishika.jpg` (portrait, 4:5, ~1200px tall), set `photo` in `src/data/profile.js` |
| Resume | Put it at `public/Ishika-Shukla-Resume.pdf`, set `resumeUrl` |
| Email, LinkedIn, institution | `src/data/profile.js` |
| Elexon internship role, organization, dates | `src/data/experience.js` (`elexon` entry) |
| GitHub / live demo links per project | `links` in `src/data/projects.js` |
| Real screenshots | Put images in `public/images/projects/`, add `{ src, alt, caption }` to `screenshots` |
| Tech stack for AEROTWIN-HUMS and Elexon | `stack`, then set `stackConfirmed: true` |
| Project status (SolarSmart, IDS) | `status` |
| Approved IDS metrics | `metrics: [{ label, value }]` on the IDS project |
| Case study wording reviewed | set `confirmed: true` per project to remove the "draft write-up" notice |
| Contact form | Create a Formspree form, set `VITE_FORMSPREE_ID` in `.env` (and in the host's env settings) |
| Domain | Set `VITE_SITE_URL` so canonical, Open Graph and sitemap URLs are absolute |

Until a real screenshot exists, each project shows a CSS mockup labelled **Illustrative preview**. Mockups contain no numbers, so they can't be read as results.

## Contact form behaviour

- Client-side validation with field-level errors and focus moved to the first invalid field.
- Loading, success and failure states.
- It only says "Message sent" when Formspree confirms receipt. With no form ID configured it says plainly that nothing was sent and keeps the message in the form.
- Honeypot field for basic spam filtering.

If you add a different provider, update `src/lib/sendContact.js` **and** the Privacy Policy in the same change.

## Interactive features

- Project filters (Frontend, Full-Stack, AI/ML, Blockchain) with React state and a live result count for screen readers.
- Light and dark themes via CSS variables, saved to `localStorage`, applied before first paint.
- Developer terminal: `Ctrl/Cmd + K` or the backtick key. Commands: `help`, `about`, `projects` (`projects 02` opens a case study), `skills`, `contact`, `github`, `clear`. Arrow-key history, Tab completion.
- UI playground: live button, form field, card and switch components with variant, size, corner, accent and surface controls, plus generated JSX.
- Copy email with visible and announced confirmation.
- Accessible mobile menu (Escape to close, focus management, scroll lock).

## Visual effects

All of these are pure CSS or small hooks, with no animation library. Each one switches off under `prefers-reduced-motion`, and the content is still all there when it does.

- Hero: words rise in on load, "thoughtful" is shown selected as it would be in a design tool (handles, type tag, and a live size readout measured with ResizeObserver), and there's a blueprint grid, a pixel ruler and a slowly rotating badge on the photo frame.
- A slanted tech-stack marquee that pauses on hover.
- "Living" project previews: each mockup plays a short loop (a search being typed, bars growing, a radar sweep, chart lines drawing, matrix cells lighting up, blocks being mined). They only run while on screen, and they tilt toward you on hover.
- Section titles wipe up into view, labels decode from random glyphs, and oversized outlined section numbers sit behind them.
- A reading progress bar under the nav, timeline rules that fill as you scroll, and a drifting blue glow on the Exploring panel.
- The terminal prints a boot log, with counts taken from the real data, the first time it opens.

## Deploying

Vercel: import the repo, framework "Vite", add the env vars. `vercel.json` handles SPA routing.
Netlify: build `npm run build`, publish `dist`. `public/_redirects` handles SPA routing.
Cloudflare Workers: [`wrangler.jsonc`](./wrangler.jsonc) serves the Vite build from `dist` and routes SPA paths to `index.html`. The GitHub Actions workflow deploys automatically whenever a commit is pushed to `main`.

To enable Cloudflare deploys, add `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` under the repository's **Settings → Secrets and variables → Actions**. The API token needs permission to edit Workers. The first successful workflow creates the `ishika-shukla-portfolio` Worker; attach your website's domain to it in the Cloudflare dashboard if needed.

`npm run images` regenerates the favicon PNGs and `og-image.png` (needs Playwright installed).

See `LAUNCH_CHECKLIST.md` before calling the site launched.
