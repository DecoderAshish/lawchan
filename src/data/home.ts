import {
  BarChart3,
  Clapperboard,
  LineChart,
  PenTool,
  Sparkles,
  Target,
  Video,
} from "lucide-react";

export const home = {
  hero: {
    eyebrow: "Growth-first social systems",
    headline: "Helping Brands Grow Through Content, Creativity & Strategy.",
    subheading:
      "Results-driven Social Media Manager helping brands scale through strategic storytelling, short-form video, social media growth, analytics, and performance-driven content.",
    recruiterNote: "Recruiters: everything you need in 30 seconds.",
  },
  stats: [
    { value: 3, suffix: "+", label: "Brands Worked With" },
    { value: 180, suffix: "%", label: "Follower Growth" },
    { value: 300, suffix: "%", label: "Campaign Growth" },
    { value: 60, suffix: "+", label: "Content Pieces Monthly" },
    { value: 100, suffix: "+", label: "Creative Assets" },
  ],
  tags: [
    "Social Media",
    "Instagram",
    "LinkedIn",
    "YouTube",
    "Content Strategy",
    "SEO",
    "SMO",
    "Performance Marketing",
    "Brand Growth",
    "Video Editing",
    "Creative Direction",
    "Analytics",
  ],
  brands: [
    {
      name: "Decoder Entity",
      intro: "Founder-led growth storytelling across social.",
      href: "/case-studies/decoder-entity",
    },
    {
      name: "Xane Funds",
      intro: "Performance content & trust-building for finance.",
      href: "/case-studies/xane-funds",
    },
    {
      name: "The Trading Femme",
      intro: "Community-driven content and short-form video.",
      href: "/case-studies/the-trading-femme",
    },
  ],
  services: [
    { title: "Social Media Management", icon: Sparkles },
    { title: "Content Strategy", icon: PenTool },
    { title: "Brand Growth", icon: Target },
    { title: "Video Editing", icon: Video },
    { title: "Creative Direction", icon: Clapperboard },
    { title: "Campaign Planning", icon: LineChart },
    { title: "Content Marketing", icon: Sparkles },
    { title: "Performance Reporting", icon: BarChart3 },
    { title: "Community Building", icon: Sparkles },
    { title: "Personal Branding", icon: Target },
  ],
  testimonials: [
    {
      quote:
        "Lawchan doesn't just post — he builds a narrative, measures what matters, and turns content into growth.",
      name: "Placeholder testimonial",
      role: "Brand Partner",
      isPlaceholder: true,
    },
    {
      quote:
        "The strategy, execution, and reporting were clear from day one. It felt like working with a product team.",
      name: "Placeholder testimonial",
      role: "Marketing Lead",
      isPlaceholder: true,
    },
  ],
} as const;
