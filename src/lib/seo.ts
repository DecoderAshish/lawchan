import type { Metadata } from "next";

import { seo } from "@/data/seo";

export function absoluteUrl(path: string) {
  return new URL(path, seo.siteUrl).toString();
}

export function getMetadataBase(): URL {
  if (seo.isPreview && process.env.VERCEL_URL) {
    return new URL(`https://${process.env.VERCEL_URL}`);
  }
  return new URL(seo.siteUrl);
}

export const defaultRobotsMetadata: Metadata["robots"] = seo.isPreview
  ? {
      index: false,
      follow: false,
      nocache: true,
      googleBot: {
        index: false,
        follow: false,
        noimageindex: true,
      },
    }
  : {
      index: true,
      follow: true,
    };

export function createPageMetadata(input: {
  title: string;
  description: string;
  canonicalPath: string;
  openGraphType?: "website" | "profile";
}): Metadata {
  const canonical = absoluteUrl(input.canonicalPath);
  const ogImageUrl = seo.isPreview
    ? "/opengraph-image"
    : absoluteUrl("/opengraph-image");
  const twitterImageUrl = seo.isPreview
    ? "/twitter-image"
    : absoluteUrl("/twitter-image");

  return {
    title: input.title,
    description: input.description,
    alternates: seo.isPreview ? undefined : { canonical },
    openGraph: {
      title: input.title,
      description: input.description,
      url: seo.isPreview ? undefined : canonical,
      siteName: seo.siteName,
      locale: seo.locale,
      type: input.openGraphType ?? "website",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: "Lawchan Prakash Karmali — Social Media Manager",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: input.title,
      description: input.description,
      images: [twitterImageUrl],
    },
    robots: defaultRobotsMetadata,
  };
}
