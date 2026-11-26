export type PortfolioCategory =
  | "All"
  | "Short-Form Video"
  | "Content Strategy"
  | "Graphics & Design"
  | "Analytics & SMO";

export type PortfolioItem = {
  id: string;
  title: string;
  roleContext: string;
  description: string;
  category: Exclude<PortfolioCategory, "All">;
  platforms: string[];
  tools: string[];
  teamNeed: string;
  deliverables: string[];
  caseStudyHref: string;
  caseStudyLabel: string;
};

export const portfolioCategories: PortfolioCategory[] = [
  "All",
  "Short-Form Video",
  "Content Strategy",
  "Graphics & Design",
  "Analytics & SMO",
];

export const portfolio: PortfolioItem[] = [
  {
    id: "decoders-reels-production",
    title: "50+ Monthly Reels & Short-Form Video Production",
    roleContext: "Decoders Entity · Apr 2025–May 2026",
    description:
      "High-cadence short-form video editing workflow built in CapCut and VN for Instagram and LinkedIn distribution.",
    category: "Short-Form Video",
    platforms: ["Instagram", "LinkedIn"],
    tools: ["CapCut", "VN"],
    teamNeed:
      "Consistent volume of short-form video assets without sacrificing pacing, clarity, or brand positioning.",
    deliverables: [
      "50+ edited videos and reels per month",
      "Platform-specific framing, cuts, and caption pacing",
      "Coordinated campaign edits aligned with design and marketing",
    ],
    caseStudyHref: "/case-studies/decoder-entity",
    caseStudyLabel: "Decoders Entity Case Study",
  },
  {
    id: "trading-femme-content-engine",
    title: "60+ Monthly Multi-Format Content Output",
    roleContext: "The Trading Femme · Jun 2026–Sep 2026",
    description:
      "Combined short-form video, static graphics, and campaign assets built from marketing briefs for Instagram and YouTube.",
    category: "Short-Form Video",
    platforms: ["Instagram", "YouTube"],
    tools: ["CapCut", "VN", "Canva", "Photoshop"],
    teamNeed:
      "Reliable monthly asset production covering Reels, Shorts, and promotional campaign graphics.",
    deliverables: [
      "60+ content assets delivered per month",
      "Short-form educational and campaign clips",
      "Campaign brief execution in sync with the marketing team",
    ],
    caseStudyHref: "/case-studies/the-trading-femme",
    caseStudyLabel: "The Trading Femme Case Study",
  },
  {
    id: "cross-platform-calendars",
    title: "Instagram, YouTube & LinkedIn Content Calendars",
    roleContext: "Decoders Entity & The Trading Femme · 2025–2026",
    description:
      "Structured publishing schedules mapping content themes, brand voice, and campaign milestones across platforms.",
    category: "Content Strategy",
    platforms: ["Instagram", "YouTube", "LinkedIn"],
    tools: ["Content Calendars", "Brand Messaging", "Campaign Coordination"],
    teamNeed:
      "Predictable publishing rhythm so marketing, design, and leadership stay aligned on what ships each week.",
    deliverables: [
      "End-to-end editorial calendars tailored to each platform",
      "Campaign rollout coordination with design and marketing teams",
      "Consistent brand messaging across formats",
    ],
    caseStudyHref: "/case-studies",
    caseStudyLabel: "View Case Studies",
  },
  {
    id: "campaign-graphics-visuals",
    title: "Social Graphics & Campaign Visual Assets",
    roleContext: "The Trading Femme & Decoders Entity · 2025–2026",
    description:
      "Scroll-friendly carousels, thumbnails, and campaign graphics created in Canva and Photoshop to match brand guidelines.",
    category: "Graphics & Design",
    platforms: ["Instagram", "YouTube", "LinkedIn"],
    tools: ["Canva", "Photoshop"],
    teamNeed:
      "Cohesive visual assets that translate campaign briefs and complex topics into clear social graphics.",
    deliverables: [
      "Campaign and announcement graphics",
      "Reusable social post layouts aligned with brand voice",
      "Visual assets integrated into monthly 60+ asset pipelines",
    ],
    caseStudyHref: "/case-studies/the-trading-femme",
    caseStudyLabel: "The Trading Femme Case Study",
  },
  {
    id: "xane-performance-smo",
    title: "Performance Tracking & SMO Workflow",
    roleContext: "Xane Funds · May 2026–Sep 2026",
    description:
      "Tracking reach, engagement, and follower growth alongside social media optimization (SMO) across YouTube and Instagram.",
    category: "Analytics & SMO",
    platforms: ["Instagram", "YouTube"],
    tools: ["Meta Business Suite", "SMO Practices", "Metric Tracking"],
    teamNeed:
      "Clearer visibility into how published content performs and stronger organic discoverability.",
    deliverables: [
      "Tracking reach, engagement, and follower growth to guide upcoming content choices",
      "SMO best practices applied to Instagram and YouTube publishing",
      "Consistent brand communication alignment across channels",
    ],
    caseStudyHref: "/case-studies/xane-funds",
    caseStudyLabel: "Xane Funds Case Study",
  },
  {
    id: "paid-social-foundation",
    title: "Paid Social & Business Suite Tooling Foundation",
    roleContext: "Ongoing Skill Development · 2025–2026",
    description:
      "Working familiarity with Meta Business Suite, Meta Ads, and Google Ads to support organic-to-campaign coordination.",
    category: "Analytics & SMO",
    platforms: ["Instagram", "YouTube", "LinkedIn"],
    tools: ["Meta Business Suite", "Meta Ads", "Google Ads"],
    teamNeed:
      "Content creators and social managers who understand business-suite workflows and paid-social fundamentals.",
    deliverables: [
      "Working familiarity with Meta Business Suite publishing and insights",
      "Foundational knowledge of Meta Ads and Google Ads campaign concepts",
      "Organic content coordination alongside marketing teams",
    ],
    caseStudyHref: "/resume",
    caseStudyLabel: "View Full Résumé",
  },
];
