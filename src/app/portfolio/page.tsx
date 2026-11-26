import type { Metadata } from "next";

import { PortfolioGallery } from "@/components/portfolio/portfolio-gallery";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-jsonld";
import { SectionHeading } from "@/components/typography/section-heading";
import { portfolio } from "@/data/portfolio";
import { seo } from "@/data/seo";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: seo.pages["/portfolio"].title,
  description: seo.pages["/portfolio"].description,
  canonicalPath: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-24 pt-10">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Portfolio", path: "/portfolio" },
        ]}
      />

      <section className="relative overflow-hidden rounded-[44px] border border-white/55 bg-white/50 px-6 py-14 shadow-[0_26px_90px_rgba(2,8,23,0.10)] backdrop-blur-[18px] sm:px-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(96,165,250,0.20),transparent_55%),radial-gradient(circle_at_70%_35%,rgba(37,99,235,0.14),transparent_55%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.72),rgba(255,255,255,0.40))]"
        />
        <div className="relative">
          <SectionHeading
            as="h1"
            eyebrow="Portfolio"
            title="Deliverables & Workflows"
            description="A structured breakdown of short-form video, content calendars, campaign graphics, and reporting systems across my roles."
          />
        </div>
      </section>

      <section className="mt-16">
        <PortfolioGallery items={portfolio} />
      </section>
    </div>
  );
}
