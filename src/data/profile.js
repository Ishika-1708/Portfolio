/**
 * Personal details. This is the ONE place to fill in missing information.
 *
 * Any value set to `null` is treated as "not supplied yet": the UI renders a
 * clearly marked placeholder (or a disabled control) instead of inventing it.
 * See LAUNCH_CHECKLIST.md before publishing.
 */

export const profile = {
  name: "Ishika Shukla",
  firstName: "Ishika",
  role: "Frontend Developer",
  focus: ["React", "JavaScript"],
  headline: "Building thoughtful digital experiences.",
  intro:
    "I'm Ishika, a frontend developer and AI & Data Science student who enjoys creating clean, responsive and interactive web applications.",
  study: "Third-year Artificial Intelligence and Data Science student",

  /** Place the real photo at /public/images/ishika.jpg (portrait, 4:5) and set the path. */
  photo: "/public/images/ishika.jpeg", // e.g. "/images/ishika.jpg"
  photoAlt: "Portrait of Ishika Shukla",

  /** Place the PDF at /public/Ishika-Shukla-Resume.pdf and set the path. */
  resumeUrl: "/public/Ishika-Shukla-Resume.pdf", // e.g. "/Ishika-Shukla-Resume.pdf"

  email: "ishika08.shukla@gmail.com", // e.g. "name@domain.com"
  linkedin:" www.linkedin.com/in/ishika-shukla-a687a4329",
  github: "https://github.com/Ishika-1708",
  githubHandle: "Ishika-1708",

  /** Institution name for the About section. */
  institution: "Vishwakarma Institute of Technology, Pune",
};

/**
 * Contact form delivery. The form only reports "sent" when a real service accepts it.
 * Set VITE_FORMSPREE_ID in .env (see .env.example). Leave empty and the form tells
 * visitors it is not connected and offers email instead.
 */
export const contactConfig = {
  provider: "Formspree",
  providerUrl: "https://formspree.io",
  formspreeId: import.meta.env.VITE_FORMSPREE_ID || null,
};

export const site = {
  url: import.meta.env.VITE_SITE_URL || null,
  title: "Ishika Shukla | Frontend Developer | React, JavaScript",
  description:
    "Ishika Shukla is a frontend developer and AI & Data Science student building clean, responsive and interactive web applications with React and JavaScript.",
};
