/**
 * Skills, grouped. No ratings or percentages by design.
 * `projects` holds project slugs (see projects.js); `experience` holds experience ids.
 */

export const skillGroups = [
  {
    id: "core",
    label: "Core technologies",
    lead: "The foundations everything else is built on.",
    skills: [
      {
        name: "HTML5",
        note: "Semantic markup and accessible structure.",
        projects: ["devsearch-ai", "solarsmart-grid"],
      },
      {
        name: "CSS3",
        note: "Layout, theming with custom properties, and responsive styling.",
        projects: ["devsearch-ai", "solarsmart-grid"],
      },
      {
        name: "JavaScript",
        note: "The language behind every interface I build.",
        projects: ["devsearch-ai", "solarsmart-grid"],
      },
      {
        name: "React",
        note: "My main UI library, used for component-driven apps.",
        projects: ["devsearch-ai", "solarsmart-grid"],
        experience: ["blockseblock"],
      },
    ],
  },
  {
    id: "engineering",
    label: "Frontend engineering",
    lead: "How I structure, build and connect interfaces.",
    skills: [
      {
        name: "Component-based architecture",
        note: "Breaking UIs into small, composable pieces.",
        projects: ["devsearch-ai"],
      },
      {
        name: "Reusable components",
        note: "Building pieces once and using them across screens.",
        projects: ["devsearch-ai"],
      },
      {
        name: "Responsive web design",
        note: "Layouts designed for mobile, tablet and desktop.",
        projects: ["devsearch-ai", "solarsmart-grid"],
      },
      { name: "Flexbox", note: "One-dimensional layout for navigation, toolbars and rows." },
      {
        name: "CSS Grid",
        note: "Two-dimensional layout for dashboards and editorial grids.",
        projects: ["solarsmart-grid"],
      },
      {
        name: "React Hooks",
        note: "State, effects and custom hooks for shared logic.",
        projects: ["devsearch-ai", "solarsmart-grid"],
      },
      {
        name: "State management",
        note: "Keeping UI state predictable as screens grow.",
        projects: ["devsearch-ai", "solarsmart-grid"],
      },
      {
        name: "REST API integration",
        note: "Fetching and rendering data from external and in-house APIs.",
        projects: ["devsearch-ai", "solarsmart-grid", "elexon-wind-forecast"],
      },
      { name: "DOM manipulation", note: "Working with the browser directly when a framework isn't needed." },
      { name: "Form handling", note: "Inputs, validation and submission flows.", projects: ["solarsmart-grid"] },
      {
        name: "UI development",
        note: "Turning designs into working, polished interfaces.",
        projects: ["devsearch-ai", "solarsmart-grid", "aerotwin-hums"],
      },
    ],
  },
  {
    id: "tools",
    label: "Development tools",
    lead: "The workflow around the code.",
    skills: [
      {
        name: "Vite",
        note: "Fast dev server and build tool for React projects.",
        projects: ["devsearch-ai", "solarsmart-grid"],
      },
      { name: "Git", note: "Version control for every project." },
      { name: "GitHub", note: "Hosting, collaboration and project history.", projects: ["devsearch-ai"] },
      { name: "VS Code", note: "Daily editor." },
      { name: "Browser DevTools", note: "Debugging layout, network requests and performance." },
    ],
  },
  {
    id: "additional",
    label: "Additional technical skills",
    lead: "Depth from my degree and full-stack work.",
    skills: [
      {
        name: "Python",
        note: "Backend services and machine learning work.",
        projects: ["solarsmart-grid", "intrusion-detection-system"],
      },
      { name: "SQL", note: "Querying and structuring relational data." },
      {
        name: "FastAPI",
        note: "Python APIs that serve model predictions to a frontend.",
        projects: ["solarsmart-grid"],
      },
      {
        name: "Machine Learning",
        note: "Applied models, including autoencoders and gradient boosting.",
        projects: ["intrusion-detection-system", "solarsmart-grid"],
      },
      { name: "Solidity", note: "Smart contracts on Ethereum.", projects: ["blockchain-experiments"] },
      {
        name: "Web3.js",
        note: "Connecting browser interfaces to smart contracts.",
        projects: ["blockchain-experiments"],
        experience: ["blockseblock"],
      },
      { name: "AWS fundamentals", note: "Core cloud concepts and services." },
    ],
  },
];

export const allSkills = skillGroups.flatMap((g) => g.skills.map((s) => ({ ...s, group: g.id })));
