import {
  BarChart3,
  Camera,
  Clapperboard,
  Link2,
  Mail,
  Megaphone,
  MessageCircle,
} from "lucide-react";

export const site = {
  name: "Lawchan Prakash Karmali",
  shortName: "Lawchan",
  domain: "lawchan.vercel.app",
  title: "Social Media Manager",
  location: "Ranchi, Jharkhand, India",
  education: {
    degree: "B.Sc. in Mathematics",
    year: "2024",
    institution: "Ramgarh College",
    location: "Ramgarh, Jharkhand",
  },
  languages: [
    { name: "Hindi", level: "Native" },
    { name: "English", level: "Proficient (C2)" },
  ],
  tagline: "Lawchan Prakash Karmali — Social Media Manager",
  description:
    "Around 2 years of practical experience in social media management, content strategy, short-form video editing, and performance reporting across fintech and media.",
  ctas: {
    primary: { label: "View Case Studies", href: "/case-studies" },
    secondary: { label: "View Résumé", href: "/resume" },
  },
  contact: {
    email: "lawchankarmali13@gmail.com",
    phoneDisplay: "+91 62012 70717",
    phoneRaw: "+916201270717",
    linkedin: "https://www.linkedin.com/in/lawchankarmali/",
    instagram: "https://www.instagram.com/lawchan_____01/",
    whatsapp: "https://wa.me/916201270717",
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Experience", href: "/experience" },
    { label: "Case Studies", href: "/case-studies" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Services", href: "/services" },
    { label: "Résumé", href: "/resume" },
    { label: "Contact", href: "/contact" },
  ],
  socials: [
    { label: "Email", href: "mailto:lawchankarmali13@gmail.com", icon: Mail },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/lawchankarmali/", icon: Link2 },
    { label: "Instagram", href: "https://www.instagram.com/lawchan_____01/", icon: Camera },
    { label: "WhatsApp", href: "https://wa.me/916201270717", icon: MessageCircle },
  ],
  heroIcons: [
    { label: "Reporting", icon: BarChart3 },
    { label: "Strategy", icon: Megaphone },
    { label: "Short-Form Video", icon: Clapperboard },
  ],
} as const;

export type SkillGroup = {
  category: string;
  items: string[];
  note?: string;
};

export const skillsByType: SkillGroup[] = [
  {
    category: "Strategy & Execution",
    items: [
      "Content calendars",
      "Social media optimization (SMO)",
      "Campaign coordination",
      "Brand messaging",
      "Performance reporting",
      "SEO foundations",
    ],
  },
  {
    category: "Platforms",
    items: ["Instagram", "YouTube", "LinkedIn"],
  },
  {
    category: "Production Tools",
    items: ["Canva", "CapCut", "VN", "Photoshop"],
    note: "Also actively building hands-on editing speed in Adobe Premiere Pro.",
  },
  {
    category: "Digital Marketing Tools",
    items: ["Meta Business Suite", "Meta Ads", "Google Ads"],
    note: "Working familiarity and actively building hands-on proficiency alongside organic social execution.",
  },
];
