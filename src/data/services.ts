import {
  BarChart3,
  Calendar,
  Clapperboard,
  Compass,
  MessagesSquare,
  PenTool,
  Sparkles,
  Target,
} from "lucide-react";

export const services = {
  hero: {
    title: "Services",
    subtitle: "Helping brands build meaningful digital presence.",
  },
  bento: [
    {
      title: "Social Media Management",
      icon: Sparkles,
      description: "Consistent publishing + brand voice across channels.",
      deliverables: ["Content calendar", "Posting cadence", "Community replies"],
    },
    {
      title: "Content Strategy",
      icon: Target,
      description: "Pillars, formats, and hooks designed for growth.",
      deliverables: ["Content pillars", "Series formats", "Hook library"],
    },
    {
      title: "Video Editing",
      icon: Clapperboard,
      description: "Short-form edits optimized for retention and clarity.",
      deliverables: ["Reels/Shorts edits", "Captions", "Template system"],
    },
    {
      title: "Creative Direction",
      icon: Compass,
      description: "A visual system that makes the brand instantly recognizable.",
      deliverables: ["Design system", "Templates", "Creative briefs"],
    },
    {
      title: "Performance Reporting",
      icon: BarChart3,
      description: "Insights-led reporting with clear action items.",
      deliverables: ["Weekly dashboards", "Insights", "Next-week plan"],
    },
    {
      title: "Community Management",
      icon: MessagesSquare,
      description: "Engagement that feels human and protects the brand voice.",
      deliverables: ["Reply system", "Tone guide", "Escalation flow"],
    },
    {
      title: "Personal Branding",
      icon: PenTool,
      description: "Positioning and content that builds trust fast.",
      deliverables: ["Positioning", "Content plan", "Profile optimization"],
    },
    {
      title: "Content Calendar",
      icon: Calendar,
      description: "Structure that makes output predictable and consistent.",
      deliverables: ["Monthly calendar", "Batching plan", "Publishing rhythm"],
    },
  ],
  process: [
    { title: "Discover", description: "Understand goals, audience, and constraints." },
    { title: "Research", description: "Study competitors, formats, and signals." },
    { title: "Strategy", description: "Define pillars, hooks, cadence, and KPIs." },
    { title: "Creation", description: "Ship content with speed and consistency." },
    { title: "Optimization", description: "Iterate using performance insights." },
    { title: "Growth", description: "Double down on what works and scale." },
  ],
  why: [
    { title: "Creative thinking", description: "Strong hooks and storytelling." },
    { title: "Data driven", description: "Decisions backed by metrics." },
    { title: "Consistency", description: "Systems that keep output steady." },
    { title: "Communication", description: "Clear updates and reporting." },
    { title: "Fast delivery", description: "Batching + templates for speed." },
    { title: "Brand focus", description: "A cohesive identity across content." },
  ],
} as const;
