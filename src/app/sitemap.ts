import type { MetadataRoute } from "next";

import { caseStudies } from "@/data/case-studies";
import { seo } from "@/data/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes = Object.keys(seo.pages).map((path) => ({
    url: `${seo.siteUrl}${path}`,
    lastModified: now,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.7,
  })) satisfies MetadataRoute.Sitemap;

  const dynamicRoutes = caseStudies.map((cs) => ({
    url: `${seo.siteUrl}/case-studies/${cs.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.75,
  })) satisfies MetadataRoute.Sitemap;

  return [...staticRoutes, ...dynamicRoutes];
}

