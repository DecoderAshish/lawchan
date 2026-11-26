export type ExperienceItem = {
  company: string;
  role: string;
  duration: string;
  location: string;
  industry: string;
  summary: string;
  responsibilities: string[];
  outcomes: string[];
  platforms: string[];
  tools: string[];
  caseStudyHref: string;
  highlight?: { label: string; value: string; note?: string };
};

export const experience: ExperienceItem[] = [
  {
    company: "The Trading Femme",
    role: "Digital Content Creator",
    duration: "Jun 2026–Sep 2026",
    location: "Ranchi, Jharkhand, India · Remote",
    industry: "Fintech / Trading Education",
    summary:
      "Led high-volume content creation and calendar execution across Instagram and YouTube, turning marketing campaign briefs into consistent short-form video and visual assets.",
    responsibilities: [
      "Produced 60+ content assets per month across short-form videos, graphics, and campaign assets",
      "Built and maintained content calendars for Instagram and YouTube aligned with brand voice",
      "Collaborated with the marketing team to translate campaign briefs into ready-to-publish visual and video content",
    ],
    outcomes: [
      "Delivered 60+ monthly content assets across video, graphics, and campaign formats",
      "Maintained consistent cross-platform publishing cadence on Instagram and YouTube",
    ],
    platforms: ["Instagram", "YouTube"],
    tools: ["Canva", "CapCut", "VN", "Photoshop"],
    caseStudyHref: "/case-studies/the-trading-femme",
    highlight: { label: "Output Volume", value: "60+ / mo", note: "Content assets" },
  },
  {
    company: "Xane Funds",
    role: "Digital Operations Executive",
    duration: "May 2026–Sep 2026",
    location: "Ranchi, Jharkhand, India · Hybrid",
    industry: "Fintech / Proprietary Trading",
    summary:
      "Supported digital operations through performance metric tracking, consistent brand communications, and social media optimization across YouTube and Instagram.",
    responsibilities: [
      "Tracked reach, engagement, and follower growth to inform content and campaign decisions",
      "Supported strategic brand communications across digital channels to keep tone and messaging consistent",
      "Applied social media optimization (SMO) practices to improve content discoverability across Instagram and YouTube",
    ],
    outcomes: [
      "Connected reach, engagement, and follower metrics directly to content planning cycles",
      "Standardized SMO practices across YouTube and Instagram uploads",
    ],
    platforms: ["Instagram", "YouTube"],
    tools: ["Meta Business Suite", "SMO Workflows", "Performance Tracking"],
    caseStudyHref: "/case-studies/xane-funds",
    highlight: { label: "Focus", value: "SMO & KPIs", note: "Reach, engagement, growth" },
  },
  {
    company: "Decoders Entity",
    role: "Social Media Manager",
    duration: "Apr 2025–May 2026",
    location: "Jaipur, India · Remote",
    industry: "Technology & Digital Services",
    summary:
      "Owned end-to-end social media strategy, content calendars, and high-frequency short-form video production across Instagram and LinkedIn.",
    responsibilities: [
      "Managed social media strategy and publishing calendars across Instagram and LinkedIn",
      "Produced and edited 50+ videos and reels per month using CapCut and VN",
      "Executed content campaigns aligned with brand positioning alongside design and marketing teammates",
    ],
    outcomes: [
      "Maintained a monthly production pace of 50+ short-form videos and reels",
      "180% follower growth (résumé-reported outcome tied to this role)",
      "200% engagement growth (résumé-reported outcome tied to this role)",
    ],
    platforms: ["Instagram", "LinkedIn"],
    tools: ["CapCut", "VN", "Canva", "Meta Business Suite"],
    caseStudyHref: "/case-studies/decoder-entity",
    highlight: {
      label: "Video Output",
      value: "50+ / mo",
      note: "180% follower & 200% engagement growth (résumé-reported)",
    },
  },
];
