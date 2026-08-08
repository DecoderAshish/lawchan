import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SiteShell } from "@/components/shell/site-shell";
import type React from "react";
import { seo } from "@/data/seo";
import { SiteJsonLd } from "@/components/seo/site-jsonld";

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
  metadataBase: new URL("https://lawchan.in"),
  title: {
    default: seo.pages["/"].title,
    template: "%s",
  },
  description: seo.pages["/"].description,
  keywords: [...seo.keywords],
  alternates: { canonical: seo.siteUrl },
  openGraph: {
    title: seo.pages["/"].title,
    description: seo.pages["/"].description,
    url: seo.siteUrl,
    siteName: "lawchan.in",
    locale: seo.locale,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: seo.pages["/"].title,
    description: seo.pages["/"].description,
  },
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [{ url: "/icon" }],
    apple: [{ url: "/apple-icon" }],
  },
  robots: {
    index: true,
    follow: true,
  },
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
