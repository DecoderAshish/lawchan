import {
  BarChart3,
  Brush,
  Compass,
  Layers,
  Sparkles,
  TrendingUp,
} from "lucide-react";

export const about = {
  hero: {
    title: "Building brands isn’t just about posting content.",
    subtitle:
      "It’s about understanding people, storytelling, creativity, and consistent execution.",
    highlight:
      "I treat social media like a growth system: strategy → creative → iteration → results.",
  },
  story: {
    title: "Who am I?",
    points: [
      "A creative who thinks like an analyst.",
      "A strategist who ships consistently.",
      "A video editor who understands hooks, pacing, and retention.",
      "A communicator who keeps stakeholders aligned with clear reporting.",
    ],
  },
  timeline: [
    {
      year: "2024",
      role: "Social Media Manager",
      company: "Decoder Entity",
      note: "Built repeatable content systems and weekly performance reporting.",
    },
    {
      year: "2024",
      role: "Digital Content Creator",
      company: "The Trading Femme",
      note: "Short-form video + community momentum through recurring series.",
    },
    {
      year: "2023",
      role: "Digital Operations Executive",
      company: "Xane Funds",
      note: "Performance analytics, tracking, and brand communication workflows.",
    },
  ],
  beliefs: [
    {
      title: "Creativity",
      icon: Sparkles,
      description: "Attention is earned. Creative is the lever.",
    },
    {
      title: "Consistency",
      icon: Layers,
      description: "Momentum is a habit — systems make it sustainable.",
    },
    {
      title: "Analytics",
      icon: BarChart3,
      description: "Good content is measured, then improved.",
    },
    {
      title: "Storytelling",
      icon: Brush,
      description: "People remember narratives, not metrics.",
    },
    {
      title: "Growth",
      icon: TrendingUp,
      description: "Every week should move the needle somewhere.",
    },
    {
      title: "Branding",
      icon: Compass,
      description: "Clarity builds trust. Trust drives conversion.",
    },
  ],
  philosophy: {
    quote:
      "My job is to turn content into trust — and trust into measurable growth.",
    explanation:
      "I ship fast, test assumptions, and report clearly. The goal is simple: build a brand people recognize, believe, and choose.",
  },
  funFacts: [
    { value: 60, suffix: "+", label: "Content Pieces Monthly" },
    { value: 3, suffix: "+", label: "Brands Worked With" },
    { value: 100, suffix: "+", label: "Creative Assets" },
    { value: 180, suffix: "%", label: "Follower Growth" },
    { value: 300, suffix: "%", label: "Engagement Growth" },
  ],
} as const;
