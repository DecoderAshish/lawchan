import type { MetadataRoute } from "next";

import { seo } from "@/data/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Lawchan Prakash Karmali",
    short_name: "Lawchan",
    description: seo.pages["/"].description,
    start_url: "/",
    display: "standalone",
    background_color: "#F8FAFC",
    theme_color: "#2563EB",
    icons: [
      { src: "/icon", sizes: "512x512", type: "image/png" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png", purpose: "any" },
    ],
  };
}

