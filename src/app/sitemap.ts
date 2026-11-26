import type { MetadataRoute } from "next";

import { caseStudies } from "@/data/case-studies";
import { seo } from "@/data/seo";

const pagePriorities: Record<keyof typeof seo.pages, { changeFrequency: "weekly" | "monthly" | "yearly"; priority: number }> = {
  "/": { changeFrequency: "weekly", priority: 1.0 },
  "/case-studies": { changeFrequency: "monthly", priority: 0.9 },
  "/experience": { changeFrequency: "monthly", priority: 0.85 },
  "/resume": { changeFrequency: "monthly", priority: 0.85 },
  "/about": { changeFrequency: "monthly", priority: 0.8 },
  "/portfolio": { changeFrequency: "monthly", priority: 0.75 },
  "/services": { changeFrequency: "monthly", priority: 0.7 },
  "/contact": { changeFrequency: "monthly", priority: 0.75 },
  "/privacy": { changeFrequency: "yearly", priority: 0.3 },
};

export default function sitemap(): MetadataRoute.Sitemap {
  if (seo.isPreview) {
    return [];
  }

  const staticRoutes = (Object.keys(seo.pages) as Array<keyof typeof seo.pages>).map(
    (path) => {
      const url = path === "/" ? `${seo.siteUrl}/` : `${seo.siteUrl}${path}`;
      const config = pagePriorities[path];
      return {
        url,
        changeFrequency: config.changeFrequency,
        priority: config.priority,
      };
    }
  ) satisfies MetadataRoute.Sitemap;

  const caseStudyRoutes = caseStudies.map((cs) => ({
    url: `${seo.siteUrl}/case-studies/${cs.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  })) satisfies MetadataRoute.Sitemap;

  return [...staticRoutes, ...caseStudyRoutes];
}
