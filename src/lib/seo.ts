import type { Metadata } from "next";

import { seo } from "@/data/seo";

export function absoluteUrl(path: string) {
  return new URL(path, seo.siteUrl).toString();
}

export function createPageMetadata(input: {
  title: string;
  description: string;
  canonicalPath: string;
}): Metadata {
  const canonical = absoluteUrl(input.canonicalPath);

  return {
    title: input.title,
    description: input.description,
    keywords: [...seo.keywords],
    alternates: { canonical },
    openGraph: {
      title: input.title,
      description: input.description,
      url: canonical,
      siteName: "lawchan.in",
      locale: seo.locale,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: input.title,
      description: input.description,
    },
  };
}

