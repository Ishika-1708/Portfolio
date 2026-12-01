/**
 * Experience entries. Fields set to null render as "to be confirmed" placeholders.
 */

export const experience = [
  {
    id: "blockseblock",
    role: "AI & Tech Decentralised Intern",
    organization: "Blockseblock",
    location: "Pune",
    period: "August 2025 to September 2025",
    points: [
      "Explored AI and ML solutions for the team's products.",
      "Worked on LLM pipeline optimization.",
      "Developed React frontend features.",
      "Built decentralized integrations with Web3.js.",
      "Analysed and iterated on AI and blockchain systems.",
    ],
    tags: ["React", "Web3.js", "LLMs", "Blockchain"],
  },
  {
    id: "elexon",
    // Elexon internship: organization, role and dates must be confirmed by Ishika.
    role: null,
    organization: null,
    organizationHint: "Elexon internship",
    location: null,
    period: null,
    points: [
      "Built a wind forecast evaluation platform based on a UK energy utility scenario.",
      "Worked across the frontend, backend and database integration.",
    ],
    tags: ["Full-Stack", "Data visualization"],
    project: "elexon-wind-forecast",
  },
];
