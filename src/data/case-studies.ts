export type CaseStudy = {
  slug: string;
  brand: string;
  tagline: string;
  role: string;
  duration: string;
  industry: string;
  summary: string;
  objective: string;
  challenge: string;
  strategy: string[];
  execution: string[];
  highlights: string[];
  metrics: { label: string; value: string }[];
  results: { label: string; value: string; delta?: string }[];
  lessons: string[];
  gallery: { label: string; items: number }[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "decoder-entity",
    brand: "Decoder Entity",
    tagline: "Founder-led storytelling with performance discipline.",
    role: "Social Media Manager",
    duration: "2024 — Present",
    industry: "Startup / Services",
    summary:
      "Content systems that translate services into trust: strategy, visual language, reels cadence, and reporting that drove consistent inbound interest.",
    objective:
      "Build a consistent presence that clearly communicates offers, builds authority, and converts attention into inbound leads.",
    challenge:
      "Inconsistent content output and unclear messaging made it hard for new visitors to understand the value quickly.",
    strategy: [
      "Define pillars: authority, proof, behind-the-scenes, and offer clarity",
      "Build reusable templates for carousels and reels",
      "Create a weekly cadence and reporting loop",
    ],
    execution: [
      "Plan: weekly content calendar + hook library",
      "Produce: batch creation for speed and consistency",
      "Publish: optimize timing and captions for saves/shares",
      "Review: weekly insights and iteration",
    ],
    highlights: [
      "Built a repeatable weekly content cadence",
      "Improved clarity of offers with story-first posts",
      "Created short-form video templates for speed and consistency",
    ],
    metrics: [
      { label: "Content Cadence", value: "4–6 posts/week" },
      { label: "Short-form", value: "8–12 reels/month" },
      { label: "Reporting", value: "Weekly insights" },
    ],
    results: [
      { label: "Follower growth", value: "180%", delta: "+steady monthly" },
      { label: "Creative output", value: "60+/month" },
      { label: "Brand clarity", value: "Improved offer narrative" },
    ],
    lessons: [
      "Templates create consistency without killing creativity",
      "Clear offers outperform vague aesthetics",
      "Weekly reporting makes growth feel predictable",
    ],
    gallery: [
      { label: "Instagram Posts", items: 6 },
      { label: "Carousels", items: 4 },
      { label: "Reels", items: 6 },
    ],
  },
  {
    slug: "xane-funds",
    brand: "Xane Funds",
    tagline: "Finance content built on trust + clarity.",
    role: "Digital Operations Executive",
    duration: "2023 — 2024",
    industry: "Finance",
    summary:
      "Positioned the brand with authority-led content, simplified complex topics into high-retention posts, and tracked growth with a consistent reporting rhythm.",
    objective:
      "Improve campaign tracking and reporting clarity to support better decisions and more reliable performance learning.",
    challenge:
      "Without clean tracking and consistent insights, it was hard to identify what worked and scale outcomes.",
    strategy: [
      "Define KPI structure and reporting cadence",
      "Standardize dashboards and campaign tracking",
      "Align messaging with trust-building content themes",
    ],
    execution: [
      "Set up tracking: dashboards, sheets, recurring reports",
      "Coordinate: stakeholders, tasks, delivery timelines",
      "Review: insights + recommendations each cycle",
    ],
    highlights: [
      "Mapped content to trust-building milestones",
      "Designed a visual system for finance readability",
      "Iterated using engagement + retention signals",
    ],
    metrics: [
      { label: "Content Themes", value: "Authority, education" },
      { label: "Audience", value: "Finance-focused" },
      { label: "Outputs", value: "Posts + reels" },
    ],
    results: [
      { label: "Reporting clarity", value: "Improved KPI visibility" },
      { label: "Execution speed", value: "Faster decision cycles" },
      { label: "Tracking", value: "Consistent campaign logs" },
    ],
    lessons: [
      "Finance audiences reward clarity and consistency",
      "Dashboards reduce debate and speed up action",
      "Better tracking unlocks better creative decisions",
    ],
    gallery: [
      { label: "Posts", items: 6 },
      { label: "Stories", items: 4 },
      { label: "Reporting", items: 3 },
    ],
  },
  {
    slug: "the-trading-femme",
    brand: "The Trading Femme",
    tagline: "Community-first content that scales reach.",
    role: "Digital Content Creator",
    duration: "2023 — 2024",
    industry: "Education / Community",
    summary:
      "Growth storytelling designed for community and momentum: short-form video, insights-led posts, and a consistent brand voice across channels.",
    objective:
      "Grow engagement and community momentum through short-form storytelling, recurring series, and retention-led edits.",
    challenge:
      "Content needed to be consistent, fast to produce, and optimized for retention without losing authenticity.",
    strategy: [
      "Design recurring series formats (hooks, structure, CTA)",
      "Batch production and templated edits for speed",
      "Use retention signals to refine pacing and structure",
    ],
    execution: [
      "Plan weekly topics using community feedback",
      "Edit for retention: hooks, cuts, captions, pacing",
      "Publish and iterate using performance signals",
    ],
    highlights: [
      "Built recurring content series",
      "Optimized hooks + retention for reels",
      "Created a community feedback loop",
    ],
    metrics: [
      { label: "Series", value: "Recurring formats" },
      { label: "Video", value: "Retention-led edits" },
      { label: "Community", value: "Feedback-driven" },
    ],
    results: [
      { label: "Campaign growth", value: "300%" },
      { label: "Engagement", value: "Higher retention signals" },
      { label: "Consistency", value: "Repeatable weekly output" },
    ],
    lessons: [
      "Recurring series make growth compounding",
      "Strong hooks beat perfect aesthetics",
      "Community insights reduce guesswork",
    ],
    gallery: [
      { label: "Reels", items: 8 },
      { label: "Shorts", items: 6 },
      { label: "Carousels", items: 4 },
    ],
  },
];
