import {
  BarChart3,
  Calendar,
  Clapperboard,
  Compass,
  PenTool,
  Sparkles,
} from "lucide-react";

export const services = {
  hero: {
    eyebrow: "Capabilities",
    title: "How I Support Social & Content Teams",
    subtitle:
      "Practical social media management, content calendar execution, short-form video editing, and performance reporting across Instagram, YouTube, and LinkedIn.",
  },
  capabilities: [
    {
      title: "Social Media Management",
      icon: Sparkles,
      description:
        "Day-to-day channel ownership covering publishing cadence, brand voice consistency, and cross-team coordination.",
      deliverables: ["Channel management", "Consistent posting cadence", "Brand messaging alignment"],
    },
    {
      title: "Content Calendars & Strategy",
      icon: Calendar,
      description:
        "Structured weekly and monthly calendars tailored to Instagram, YouTube, and LinkedIn campaign goals.",
      deliverables: ["Editorial calendars", "Campaign brief translation", "Platform-fit formats"],
    },
    {
      title: "Short-Form Video Editing",
      icon: Clapperboard,
      description:
        "High-volume Reels and Shorts production using CapCut and VN, supported by growing proficiency in Adobe Premiere Pro.",
      deliverables: ["50–60+ asset/mo workflows", "Hooks & pacing edits", "Captions & motion cuts"],
    },
    {
      title: "Graphic & Campaign Assets",
      icon: PenTool,
      description:
        "Social graphics, carousels, and campaign visuals built in Canva and Photoshop to match brand guidelines.",
      deliverables: ["Campaign graphics", "Carousel layouts", "Reusable visual templates"],
    },
    {
      title: "Social Media Optimization (SMO)",
      icon: Compass,
      description:
        "Applying SMO and SEO foundations to improve content discoverability across YouTube and Instagram.",
      deliverables: ["Discoverability optimization", "Channel hygiene", "Keyword-aware metadata"],
    },
    {
      title: "Performance Tracking & Reporting",
      icon: BarChart3,
      description:
        "Tracking reach, engagement, and follower growth to inform what content formats and topics ship next.",
      deliverables: ["Reach & engagement tracking", "Follower growth logs", "Actionable iteration notes"],
    },
  ],
  workflow: [
    {
      title: "Align on briefs",
      description: "Clarify campaign priorities, brand voice, and target platforms.",
    },
    {
      title: "Build the calendar",
      description: "Map short-form video, graphic, and campaign slots ahead of publish dates.",
    },
    {
      title: "Produce & edit",
      description: "Create graphics in Canva/Photoshop and edit Reels/Shorts in CapCut and VN.",
    },
    {
      title: "Optimize & publish",
      description: "Apply SMO best practices for discoverability across Instagram, YouTube, and LinkedIn.",
    },
    {
      title: "Review metrics",
      description: "Track reach, engagement, and follower growth to guide the next cycle.",
    },
  ],
} as const;
