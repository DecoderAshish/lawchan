export type PortfolioItem = {
  id: string;
  title: string;
  description: string;
  tags: string[];
  category:
    | "Instagram"
    | "LinkedIn"
    | "YouTube"
    | "Shorts"
    | "Reels"
    | "Graphics"
    | "Branding"
    | "Video Editing"
    | "Campaigns"
    | "Analytics";
  tools: string[];
  objective: string;
  results: string[];
};

export const portfolio: PortfolioItem[] = [
  {
    id: "reel-package",
    title: "Short-form reel package",
    description:
      "Hook-first edits, retention pacing, captions, and on-brand motion for consistent output.",
    tags: ["Reels", "Editing", "Retention"],
    category: "Reels",
    tools: ["CapCut", "VN", "Canva"],
    objective: "Increase watch time and retention through stronger hooks and pacing.",
    results: ["Retention-led edits", "Faster production using templates"],
  },
  {
    id: "carousel-system",
    title: "Instagram carousel system",
    description:
      "Template-driven carousels designed for readability, saves, and share intent.",
    tags: ["Design", "Carousels", "Storytelling"],
    category: "Instagram",
    tools: ["Canva", "Brand templates"],
    objective: "Build saves/shares with structured storytelling formats.",
    results: ["Reusable carousel templates", "Higher clarity and consistency"],
  },
  {
    id: "reporting",
    title: "Performance reporting",
    description:
      "Weekly insights that turn metrics into decisions: what to double down on and what to drop.",
    tags: ["Analytics", "Reporting", "Strategy"],
    category: "Analytics",
    tools: ["Meta Insights", "Google Sheets", "Looker Studio"],
    objective: "Turn metrics into actions through a consistent reporting rhythm.",
    results: ["Clear KPIs", "Weekly iteration loop"],
  },
];
