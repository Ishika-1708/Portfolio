/**
 * Project data. Case-study pages render entirely from this file.
 *
 * Honesty rules baked into the data shape:
 *  - `links.live` / `links.github` are null until a real URL is supplied.
 *  - `screenshots` holds only real images. When empty, the UI shows a CSS mockup
 *    labelled "Illustrative preview" (see components/ProjectPreview).
 *  - `confirmed: false` shows a "draft write-up" notice on the case study until
 *    Ishika has reviewed the wording.
 *  - `stackConfirmed: false` marks the technology list as incomplete.
 */

export const categories = [
  { id: "all", label: "All work" },
  { id: "frontend", label: "Frontend" },
  { id: "fullstack", label: "Full-Stack" },
  { id: "aiml", label: "AI/ML" },
  { id: "blockchain", label: "Blockchain" },
];

export const projects = [
  {
    slug: "devsearch-ai",
    number: "01",
    title: "DevSearch AI",
    category: "Frontend Development / Search Engine",
    filters: ["frontend"],
    status: "In development",
    preview: "search",
    summary:
      "A developer-oriented search engine built with React and Vite, with a search interface that queries the GitHub API and renders results dynamically.",
    stack: ["React", "Vite", "JavaScript", "CSS", "GitHub REST API"],
    stackConfirmed: true,
    links: {
      github: "https://github.com/Ishika-1708/DevSearch-AI",
      live: null,
    },
    screenshots: [],
    confirmed: false,
    overview:
      "DevSearch AI is a search tool aimed at developers. It is built as a React single-page application on Vite and pulls its results from the GitHub API. The project is still in development, so this page describes what exists today rather than what is planned.",
    problem:
      "Finding useful repositories and developer resources often means jumping between tabs and search syntaxes. The goal of DevSearch AI is a single, focused search interface that returns developer-relevant results quickly and presents them clearly.",
    contribution: [
      "Designed and built the frontend: layout, components and styling.",
      "Structured the UI as reusable React components.",
      "Integrated the GitHub API for search queries.",
      "Built the search flow, from query input to rendering dynamic results.",
      "Made the interface responsive across screen sizes.",
    ],
    frontend: [
      {
        title: "Component architecture",
        body: "The interface is split into small, reusable components (search input, result list, result item) so each piece can be developed and styled in isolation.",
      },
      {
        title: "Search interface",
        body: "A dedicated search input drives the flow. Results are fetched from the GitHub API and rendered dynamically as structured result items.",
      },
      {
        title: "Responsive layout",
        body: "The layout adapts from a single column on mobile to a wider results view on desktop.",
      },
    ],
    features: [
      "Search interface for developer queries",
      "GitHub API integration",
      "Dynamically rendered search results",
      "Reusable UI components",
      "Responsive design",
    ],
    decisions: [
      {
        title: "React with Vite",
        body: "Vite keeps the development loop fast and the production build small, which suits a client-side search UI.",
      },
      {
        title: "GitHub API as the data source",
        body: "Using the public GitHub API gives real, developer-relevant data without needing a custom index for the first version.",
      },
    ],
    learned: [
      "Handling asynchronous data in React components.",
      "Working with a third-party REST API and its response shapes.",
      "Planning a component structure before building screens.",
    ],
  },
  {
    slug: "solarsmart-grid",
    number: "02",
    title: "SolarSmart Grid",
    category: "Full-Stack Development / Energy Technology",
    filters: ["fullstack", "frontend", "aiml"],
    status: "Status to be confirmed",
    preview: "solar",
    summary:
      "A solar energy decision-support dashboard. Users enter their details through interactive forms and get predictions, savings, battery recommendations and grid dependency analysis presented visually.",
    stack: ["React", "Vite", "FastAPI", "Python", "Scikit-learn"],
    stackConfirmed: true,
    links: { github: null, live: null },
    screenshots: [],
    confirmed: false,
    overview:
      "SolarSmart Grid is a software-based decision-support dashboard for solar energy. A React frontend collects inputs and presents results, while a FastAPI backend with a Scikit-learn model produces the predictions.",
    problem:
      "Deciding whether solar makes sense, and how much battery storage or grid reliance to plan for, involves numbers most people can't easily interpret. The dashboard turns those inputs and predictions into something a person can read and act on.",
    contribution: [
      "Built the interactive input forms.",
      "Designed and implemented the dashboard layout.",
      "Presented predictions, energy savings, battery recommendations and grid dependency in the UI.",
      "Connected the React frontend to the FastAPI backend.",
    ],
    frontend: [
      {
        title: "Input forms",
        body: "Forms collect the parameters the model needs, with structure that guides the user through each input.",
      },
      {
        title: "Dashboard layout",
        body: "Results are grouped into distinct panels for predictions, savings, battery recommendations and grid dependency, so each answer has its own place on the screen.",
      },
      {
        title: "API integration",
        body: "The frontend sends form data to FastAPI endpoints and renders the returned predictions in the dashboard.",
      },
    ],
    features: [
      "Interactive input forms",
      "Dashboard layout",
      "Prediction presentation",
      "Energy savings visualization",
      "Battery recommendations",
      "Grid dependency analysis",
      "Frontend and backend API integration",
    ],
    decisions: [
      {
        title: "Separate frontend and Python backend",
        body: "Keeping the model in a FastAPI service lets the Python ML code stay in Python, while the React app focuses on input and presentation.",
      },
    ],
    learned: [
      "Designing a dashboard around the questions a user is trying to answer.",
      "Passing data between a React client and a Python API.",
      "Presenting model output in a way non-experts can follow.",
    ],
  },
  {
    slug: "aerotwin-hums",
    number: "03",
    title: "AEROTWIN-HUMS",
    category: "Dashboard UI / Aerospace Technology",
    filters: ["frontend"],
    status: "UI redesign",
    preview: "aero",
    summary:
      "A UI redesign for an aerospace health and usage monitoring system, focused on telemetry visualization, a 3D aircraft view and a clearer information hierarchy across monitoring panels.",
    stack: [],
    stackConfirmed: false,
    redesignNote: "This is a UI redesign. I did not develop the underlying health and usage monitoring system.",
    links: { github: null, live: null },
    screenshots: [],
    confirmed: false,
    overview:
      "AEROTWIN-HUMS is a redesign of the interface for an aerospace Health and Usage Monitoring System (HUMS). My work was on the interface: how telemetry, aircraft state and monitoring information are laid out and presented.",
    problem:
      "Monitoring interfaces carry a lot of data at once. When everything has equal weight, important signals are harder to spot. The redesign set out to give the dashboard a clearer hierarchy and a consistent visual language.",
    contribution: [
      "Redesigned the dashboard with an aerospace-inspired visual style.",
      "Designed telemetry visualization panels.",
      "Included a 3D aircraft visualization in the interface.",
      "Reworked the information hierarchy across monitoring panels.",
      "Kept visual consistency across the interface.",
    ],
    frontend: [
      {
        title: "Information hierarchy",
        body: "Panels were organised so the most important monitoring information reads first, with supporting detail grouped around it.",
      },
      {
        title: "Telemetry and 3D views",
        body: "Telemetry visualizations and a 3D aircraft view sit alongside the monitoring panels to give spatial and time-based context.",
      },
      {
        title: "Visual consistency",
        body: "A consistent set of colours, type styles and panel treatments ties the screens together.",
      },
    ],
    features: [
      "Aerospace-inspired dashboard design",
      "Telemetry visualization",
      "3D aircraft visualization",
      "Monitoring panels",
      "Clear information hierarchy",
      "Consistent visual system",
    ],
    decisions: [
      {
        title: "Hierarchy before decoration",
        body: "The redesign prioritised what an operator needs to see first, then applied the visual style around that structure.",
      },
    ],
    learned: [
      "Designing for data-dense, monitoring-style interfaces.",
      "Building a consistent visual system across many panels.",
    ],
  },
  {
    slug: "elexon-wind-forecast",
    number: "04",
    title: "Elexon Wind Forecast Evaluation Platform",
    category: "Full-Stack Development / Energy Technology",
    filters: ["fullstack", "frontend"],
    status: "Internship project",
    preview: "wind",
    summary:
      "An internship platform, based on a UK energy utility scenario, that evaluates wind power forecasts and helps explain additional procurement requirements.",
    stack: [],
    stackConfirmed: false,
    modelNote: "This platform evaluates existing forecasts. I did not train a new forecasting model.",
    links: { github: null, live: null },
    screenshots: [],
    confirmed: false,
    overview:
      "Built during an internship, this platform evaluates wind power forecasts in a UK energy utility scenario. It compares forecasts against outcomes and helps users understand when additional energy procurement may be required.",
    problem:
      "When wind forecasts miss, a utility may need to procure additional energy. Understanding how forecasts performed, and what that means for procurement, requires the data to be evaluated and presented clearly.",
    contribution: [
      "Built the forecast evaluation dashboard.",
      "Created the data visualizations.",
      "Integrated the frontend with the backend and database.",
      "Presented performance analysis of the forecasts.",
      "Designed user workflows through the platform.",
    ],
    frontend: [
      {
        title: "Evaluation dashboard",
        body: "The dashboard brings forecast and evaluation data into one view so users can review forecast performance.",
      },
      {
        title: "Data visualization",
        body: "Charts present forecast performance so differences are visible at a glance rather than buried in tables.",
      },
      {
        title: "User workflows",
        body: "The interface guides users through evaluating forecasts and understanding procurement implications.",
      },
    ],
    features: [
      "Forecast evaluation dashboard",
      "Data visualization",
      "Frontend and backend integration",
      "Performance analysis",
      "User workflows",
      "Database integration",
    ],
    decisions: [
      {
        title: "Evaluate, don't re-forecast",
        body: "The platform focuses on evaluating the forecasts that already exist, which keeps the scope on analysis and presentation.",
      },
    ],
    learned: [
      "Working within a real-world energy industry scenario.",
      "Connecting a frontend to a backend and database end to end.",
    ],
  },
  {
    slug: "intrusion-detection-system",
    number: "05",
    title: "AI-Powered Intrusion Detection System",
    category: "Machine Learning / Cybersecurity",
    filters: ["aiml"],
    status: "Status to be confirmed",
    preview: "ids",
    summary:
      "A machine learning intrusion detection system using autoencoders and gradient boosting, with a dashboard that presents traffic analysis, attack classifications and model evaluation.",
    stack: ["Python", "Machine Learning", "Autoencoders", "Gradient Boosting"],
    stackConfirmed: false,
    /** Approved metrics only. Leave empty until Ishika supplies figures cleared for publishing. */
    metrics: [],
    links: { github: null, live: null },
    screenshots: [],
    confirmed: false,
    overview:
      "This project detects network intrusions using machine learning, combining autoencoders with gradient boosting. A dashboard presents the analysis and model results so they can be understood without reading raw output.",
    problem:
      "An intrusion detection system is only useful if people can trust and interpret it. False alarms waste attention and missed detections are costly, so both need to be visible alongside the classification results.",
    contribution: [
      "Developed the dashboard.",
      "Presented network traffic analysis.",
      "Displayed attack classification results.",
      "Visualized model evaluation, including false alarms and missed detections.",
      "Integrated the model output with the frontend.",
    ],
    frontend: [
      {
        title: "Results dashboard",
        body: "Classification results, traffic analysis and evaluation views are grouped on a single dashboard.",
      },
      {
        title: "Error visibility",
        body: "False alarms and missed detections are shown explicitly, rather than only an overall score.",
      },
    ],
    features: [
      "Dashboard development",
      "Network traffic analysis presentation",
      "Attack classification results",
      "Model evaluation visualization",
      "False alarm and missed detection presentation",
      "Frontend integration",
    ],
    decisions: [
      {
        title: "Show the errors, not just accuracy",
        body: "Presenting false alarms and missed detections separately gives a more honest view of how the model behaves.",
      },
    ],
    learned: [
      "Presenting model evaluation so it can be interpreted correctly.",
      "Combining different model types in one pipeline.",
    ],
  },
  {
    slug: "blockchain-experiments",
    number: "06",
    title: "Blockchain and Smart Contract Experiments",
    category: "Blockchain Development",
    filters: ["blockchain"],
    status: "Technical experiments",
    preview: "chain",
    summary:
      "A set of hands-on experiments with Solidity smart contracts on Ethereum, written and tested in Remix IDE, and connected to the browser with Web3.js.",
    stack: ["Solidity", "Ethereum", "Remix IDE", "Web3.js"],
    stackConfirmed: true,
    links: { github: null, live: null },
    screenshots: [],
    confirmed: false,
    overview:
      "These are technical experiments rather than a finished product. They cover writing smart contracts in Solidity, working with data structures such as arrays and mappings, and connecting contracts to a web interface with Web3.js.",
    problem:
      "Learning how decentralized applications work means understanding both sides: the contract logic on chain and the frontend that talks to it.",
    contribution: [
      "Wrote Solidity smart contracts.",
      "Worked with arrays and mappings in contracts.",
      "Used Remix IDE to write, compile and test contracts.",
      "Connected contracts to a web frontend using Web3.js.",
      "Explored how decentralized applications are structured.",
    ],
    frontend: [
      {
        title: "Web3.js integration",
        body: "Web3.js is used to connect a browser interface to deployed contracts, so contract functions can be called from the UI.",
      },
    ],
    features: [
      "Solidity smart contracts",
      "Ethereum",
      "Arrays and mappings",
      "Remix IDE",
      "Web3.js",
      "Decentralized application structure",
    ],
    decisions: [
      {
        title: "Remix for iteration",
        body: "Remix IDE allows contracts to be written, compiled and tested quickly in the browser, which suits experimentation.",
      },
    ],
    learned: [
      "How Solidity data structures like mappings and arrays behave.",
      "How a frontend communicates with a smart contract.",
    ],
  },
];

export const getProject = (slug) => projects.find((p) => p.slug === slug);
