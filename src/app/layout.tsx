import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import type React from "react";

import { SiteJsonLd } from "@/components/seo/site-jsonld";
import { SiteShell } from "@/components/shell/site-shell";
import { seo } from "@/data/seo";
import { defaultRobotsMetadata, getMetadataBase } from "@/lib/seo";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "900"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: getMetadataBase(),
  title: {
    default: seo.pages["/"].title,
    template: "%s",
  },
  description: seo.pages["/"].description,
  openGraph: {
    siteName: seo.siteName,
    locale: seo.locale,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [{ url: "/icon" }],
    apple: [{ url: "/apple-icon" }],
  },
  robots: defaultRobotsMetadata,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <SiteJsonLd />
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
