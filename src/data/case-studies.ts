export type CaseStudyResult = {
  label: string;
  value: string;
  sourceNote?: string;
};

export type CaseStudy = {
  slug: string;
  brand: string;
  tagline: string;
  role: string;
  duration: string;
  location: string;
  industry: string;
  platforms: string[];
  tools: string[];
  summary: string;
  teamNeeded: string;
  whatOwned: string[];
  whatDelivered: string[];
  evidence: CaseStudyResult[];
  evidenceNote: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "the-trading-femme",
    brand: "The Trading Femme",
    tagline: "Sustaining 60+ monthly content assets across Instagram and YouTube.",
    role: "Digital Content Creator",
    duration: "Jun 2026–Sep 2026",
    location: "Ranchi, Jharkhand, India · Remote",
    industry: "Fintech / Trading Education",
    platforms: ["Instagram", "YouTube"],
    tools: ["CapCut", "VN", "Canva", "Photoshop"],
    summary:
      "Built content calendars and produced 60+ short-form video, graphic, and campaign assets per month across Instagram and YouTube in coordination with marketing.",
    teamNeeded:
      "The marketing team needed a steady, reliable supply of short-form videos, visual graphics, and campaign assets aligned with brand voice and active promotional briefs across Instagram and YouTube.",
    whatOwned: [
      "Building and maintaining Instagram and YouTube content calendars",
      "End-to-end production of short-form videos, social graphics, and campaign assets",
      "Translating campaign briefs from the marketing team into platform-ready visual and video deliverables",
    ],
    whatDelivered: [
      "60+ content assets per month spanning Reels, Shorts, static graphics, and campaign visuals",
      "Consistent publishing calendars aligned with the brand’s voice and campaign schedule",
      "Cross-format visual assets tailored for both Instagram feeds/Reels and YouTube Shorts",
    ],
    evidence: [
      {
        label: "Monthly Production Volume",
        value: "60+ assets/mo",
        sourceNote: "Short-form videos, graphics, and campaign assets",
      },
      {
        label: "Primary Channels",
        value: "Instagram & YouTube",
        sourceNote: "Calendar planning and content publishing",
      },
      {
        label: "Campaign Workflow",
        value: "Brief-to-Publish",
        sourceNote: "Direct collaboration with marketing team",
      },
    ],
    evidenceNote:
      "Production volume is used as the primary verified result here. Overlapping percentage ranges across reach, engagement, views, and followers noted on earlier drafts are withheld without confirmed baselines and measurement windows.",
  },
  {
    slug: "xane-funds",
    brand: "Xane Funds",
    tagline: "Connecting performance metrics, brand messaging, and SMO across channels.",
    role: "Digital Operations Executive",
    duration: "May 2026–Sep 2026",
    location: "Ranchi, Jharkhand, India · Hybrid",
    industry: "Fintech / Proprietary Trading",
    platforms: ["Instagram", "YouTube"],
    tools: ["Meta Business Suite", "SMO Workflows", "Performance Tracking"],
    summary:
      "Tracked reach, engagement, and follower growth to inform content and campaign decisions while supporting brand communications and SMO across Instagram and YouTube.",
    teamNeeded:
      "The team needed structured day-to-day performance tracking, consistent brand messaging across digital touchpoints, and stronger content discoverability on Instagram and YouTube.",
    whatOwned: [
      "Tracking and reporting social performance indicators including reach, engagement, and follower growth",
      "Supporting strategic communication initiatives to maintain brand tone and messaging consistency",
      "Applying social media optimization (SMO) practices across Instagram and YouTube",
    ],
    whatDelivered: [
      "Regular performance tracking across reach, engagement, and follower growth to inform upcoming content and campaign choices",
      "Consistent brand communications support aligned with company positioning",
      "SMO execution across YouTube and Instagram to improve content discoverability",
    ],
    evidence: [
      {
        label: "Tracked KPIs",
        value: "Reach, Engagement & Followers",
        sourceNote: "Used to guide content and campaign decisions",
      },
      {
        label: "Optimization Scope",
        value: "Instagram & YouTube SMO",
        sourceNote: "Discoverability and channel consistency",
      },
      {
        label: "Work Mode",
        value: "Hybrid Operations",
        sourceNote: "Ranchi, Jharkhand, India (May 2026–Sep 2026)",
      },
    ],
    evidenceNote:
      "Focused on verified operational responsibilities—metric tracking, brand communications support, and SMO—without publishing unverified numeric lift percentages.",
  },
  {
    slug: "decoder-entity",
    brand: "Decoders Entity",
    tagline: "High-cadence short-form video production and strategy across Instagram and LinkedIn.",
    role: "Social Media Manager",
    duration: "Apr 2025–May 2026",
    location: "Jaipur, India · Remote",
    industry: "Technology & Digital Services",
    platforms: ["Instagram", "LinkedIn"],
    tools: ["CapCut", "VN", "Canva", "Meta Business Suite"],
    summary:
      "Managed social strategy and content calendars across Instagram and LinkedIn while producing and editing 50+ videos and reels per month using CapCut and VN.",
    teamNeeded:
      "Decoders Entity needed dedicated social media management across Instagram and LinkedIn, pairing structured content calendars and brand-aligned campaigns with frequent short-form video output.",
    whatOwned: [
      "End-to-end social media strategy and content calendars across Instagram and LinkedIn",
      "Producing and editing 50+ short-form videos and reels per month in CapCut and VN",
      "Coordinating brand-aligned content campaigns alongside design and marketing teammates",
    ],
    whatDelivered: [
      "50+ edited videos and reels per month tailored for social feeds",
      "Structured content calendars across both consumer-facing (Instagram) and B2B (LinkedIn) channels",
      "Campaign coordination connecting visual design, messaging, and publishing timelines",
    ],
    evidence: [
      {
        label: "Monthly Video Output",
        value: "50+ videos/reels",
        sourceNote: "Edited monthly using CapCut and VN",
      },
      {
        label: "Follower Growth",
        value: "180%",
        sourceNote: "Résumé-reported outcome tied to this role (platform/baseline unspecified)",
      },
      {
        label: "Engagement Growth",
        value: "200%",
        sourceNote: "Résumé-reported outcome tied to this role (platform/baseline unspecified)",
      },
    ],
    evidenceNote:
      "The 180% follower growth and 200% engagement growth figures are kept separate as résumé-reported outcomes for the Decoders Entity role; exact platform breakdown, starting baseline, and measurement window are not specified in source documents.",
  },
];
