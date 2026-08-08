export type ExperienceItem = {
  company: string;
  role: string;
  duration: string;
  location: string;
  summary: string;
  responsibilities: string[];
  achievements: string[];
  skills: string[];
  tools: string[];
  caseStudyHref: string;
  highlight?: { label: string; value: string };
};

export const experience: ExperienceItem[] = [
  {
    company: "Decoder Entity",
    role: "Social Media Manager",
    duration: "2024 — Present",
    location: "India · Remote",
    summary:
      "Built a repeatable growth system across content strategy, short-form video, and performance reporting.",
    responsibilities: [
      "Content strategy & weekly calendar planning",
      "Short-form video editing and publishing workflows",
      "Audience research, hooks, and retention optimization",
      "Weekly analytics reporting with action items",
    ],
    achievements: [
      "Built repeatable content systems across Instagram and LinkedIn",
      "Led short-form video editing workflows for speed + consistency",
      "Delivered weekly reporting with insights and recommendations",
    ],
    skills: ["Instagram", "LinkedIn", "Content Strategy", "SEO", "SMO"],
    tools: ["CapCut", "VN", "Canva", "Meta Insights"],
    caseStudyHref: "/case-studies/decoder-entity",
    highlight: { label: "Follower Growth", value: "180%" },
  },
  {
    company: "Xane Funds",
    role: "Digital Operations Executive",
    duration: "2023 — 2024",
    location: "India · On-site",
    summary:
      "Owned reporting, campaign tracking, and brand communication workflows with a performance-first mindset.",
    responsibilities: [
      "Performance analytics & campaign tracking",
      "Operational coordination and reporting cadence",
      "Brand communication across channels",
      "Documentation and process improvements",
    ],
    achievements: [
      "Improved reporting clarity with consistent dashboards",
      "Streamlined campaign tracking for faster insights",
      "Enabled better decisions through measurable KPIs",
    ],
    skills: ["Performance Analytics", "Reporting", "Brand Communication"],
    tools: ["Google Sheets", "Meta Insights", "Looker Studio"],
    caseStudyHref: "/case-studies/xane-funds",
  },
  {
    company: "The Trading Femme",
    role: "Digital Content Creator",
    duration: "2023 — 2024",
    location: "India · Remote",
    summary:
      "Created short-form content designed for community momentum and fast iteration based on performance signals.",
    responsibilities: [
      "Short-form video creation and editing",
      "Content series ideation and execution",
      "Community-led topic selection",
      "Optimization via retention and engagement signals",
    ],
    achievements: [
      "Created content series designed for community-driven engagement",
      "Optimized hooks + edits for short-form retention",
      "Built a feedback loop to refine topics and formats",
    ],
    skills: ["Reels", "Storytelling", "Community", "Video Editing"],
    tools: ["CapCut", "VN", "Canva"],
    caseStudyHref: "/case-studies/the-trading-femme",
    highlight: { label: "Campaign Growth", value: "300%" },
  },
];
