# Launch checklist

**Site status: STAGING.** Do not treat the site as launched until every item below is checked and verified on the live domain.

Last reviewed: 28 November 2026. `[x]` means verified, not assumed.

| | Requirement | State and evidence |
|---|---|---|
| [ ] | Custom domain connected | No domain chosen yet |
| [ ] | HTTPS verified | Depends on domain and host |
| [ ] | Custom favicon added and verified | Favicon (SVG + PNG + apple-touch) is in the build. Needs checking in browsers on the live domain |
| [x] | All builder branding removed | No builder or "Made with AI" marks in the source or build. Footer reads "Built with React and Vite" |
| [ ] | Privacy Policy published and linked | Page exists at `/privacy`, linked from footer and contact form. Still has a placeholder for the hosting provider; not yet published |
| [ ] | Terms and Conditions published and linked | Page exists at `/terms`, linked from footer. Not yet published |
| [ ] | Actual profile photograph added | Placeholder frame in hero and About |
| [ ] | Resume uploaded and download tested | Placeholder (disabled button) |
| [ ] | GitHub and LinkedIn links verified | GitHub URL `github.com/Ishika-1708` taken from the DevSearch AI repo URL, not yet opened and confirmed. LinkedIn missing |
| [ ] | All project links tested | Only DevSearch AI has a link, not yet opened and confirmed. Others missing |
| [ ] | Contact form tested end-to-end | No sending service connected. Validation and the "not sent" state are tested |
| [x] | Mobile responsiveness verified | Checked at 390px, 820px and 1440px in Chromium: no horizontal overflow on any route, mobile menu works. Re-check on real iOS/Android devices before launch |
| [ ] | No broken images or links | Re-run once real assets and links are added |
| [ ] | No fake content or placeholder sections | Placeholders remain (photo, resume, email, LinkedIn, Elexon details, stacks, statuses, screenshots). Case-study and About copy is drafted from the brief and needs Ishika's review (`confirmed: false`) |
| [ ] | SEO metadata configured | Titles, descriptions, Open Graph image, JSON-LD, robots.txt are in place. Canonical/og:url/sitemap need `VITE_SITE_URL` |
| [x] | Production build successful | `npm run build` passes |
| [x] | No critical accessibility issues | axe-core (WCAG 2 A/AA + best practice) on home, case study, privacy and 404, light and dark: 0 violations. Keyboard: skip link, focus states, terminal and menu tested |
| [x] | No critical console errors | No errors or warnings on any route at three viewport sizes |
