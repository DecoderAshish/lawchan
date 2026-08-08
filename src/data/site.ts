import {
  BarChart3,
  Camera,
  Clapperboard,
  Mail,
  Link2,
  Megaphone,
  MessageCircle,
} from "lucide-react";

export const site = {
  name: "Lawchan Prakash Karmali",
  domain: "lawchan.in",
  title: "Social Media Manager",
  location: "India",
  tagline: "Helping Brands Grow Through Content, Creativity & Strategy.",
  description:
    "Results-driven Social Media Manager helping brands scale through strategic storytelling, short-form video, social media growth, analytics, and performance-driven content.",
  ctas: {
    primary: { label: "View Portfolio", href: "/portfolio" },
    secondary: { label: "Download Resume", href: "/resume" },
  },
  contact: {
    email: "lawchankarmali13@gmail.com",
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
    { label: "Resume", href: "/resume" },
    { label: "Contact", href: "/contact" },
  ],
  socials: [
    { label: "Email", href: "mailto:lawchankarmali13@gmail.com", icon: Mail },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/lawchankarmali/", icon: Link2 },
    { label: "Instagram", href: "https://www.instagram.com/lawchan_____01/", icon: Camera },
    { label: "WhatsApp", href: "https://wa.me/916201270717", icon: MessageCircle },
  ],
  heroIcons: [
    { label: "Analytics", icon: BarChart3 },
    { label: "Content", icon: Megaphone },
    { label: "Video", icon: Clapperboard },
  ],
} as const;
