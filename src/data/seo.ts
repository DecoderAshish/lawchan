const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "");

export const seo = {
  siteUrl: configuredSiteUrl || "https://lawchan.vercel.app",
  siteName: "Lawchan Prakash Karmali",
  isPreview: process.env.VERCEL_ENV === "preview",
  locale: "en_IN",
  pages: {
    "/": {
      title: "Lawchan Prakash Karmali | Social Media Manager",
      description:
        "Portfolio of Lawchan Prakash Karmali, a social media manager focused on Instagram and YouTube content strategy, short-form video, and performance reporting.",
    },
    "/about": {
      title: "About | Lawchan Prakash Karmali",
      description:
        "Profile, education, and content workflow of Lawchan Prakash Karmali, a Social Media Manager based in Ranchi, Jharkhand, India.",
    },
    "/experience": {
      title: "Work Experience | Lawchan Prakash Karmali",
      description:
        "Work history across The Trading Femme, Xane Funds, and Decoders Entity covering content calendars, short-form video production, SMO, and performance reporting.",
    },
    "/case-studies": {
      title: "Case Studies | Lawchan Prakash Karmali",
      description:
        "Selected social media and content case studies detailing team needs, ownership, deliverables, and reported outcomes across fintech and media.",
    },
    "/portfolio": {
      title: "Portfolio & Deliverables | Lawchan Prakash Karmali",
      description:
        "Curated overview of short-form video production, content calendars, graphic systems, and performance reporting workflows.",
    },
    "/services": {
      title: "Capabilities & Services | Lawchan Prakash Karmali",
      description:
        "Social media management, content strategy, short-form video editing, brand messaging, SMO, and performance reporting capabilities.",
    },
    "/resume": {
      title: "Résumé | Lawchan Prakash Karmali",
      description:
        "View Lawchan Prakash Karmali’s work history, skills by category, education, and download the résumé PDF.",
    },
    "/contact": {
      title: "Contact | Lawchan Prakash Karmali",
      description:
        "Reach Lawchan Prakash Karmali for Social Media Manager roles and collaborations via email, LinkedIn, or WhatsApp.",
    },
    "/privacy": {
      title: "Privacy Policy | Lawchan Prakash Karmali",
      description:
        "Privacy policy for Lawchan Prakash Karmali’s portfolio website at lawchan.vercel.app.",
    },
  },
} as const;
