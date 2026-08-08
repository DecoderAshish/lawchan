import type { Metadata } from "next";
import { Download } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/typography/section-heading";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { resume } from "@/data/resume";
import { seo } from "@/data/seo";
import { createPageMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-jsonld";

export const metadata: Metadata = createPageMetadata({
  title: seo.pages["/resume"].title,
  description: seo.pages["/resume"].description,
  canonicalPath: "/resume",
});

export default function ResumePage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-24 pt-10">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Resume", path: "/resume" },
        ]}
      />
      <section className="relative overflow-hidden rounded-[44px] border border-white/55 bg-white/45 px-6 py-14 shadow-[0_26px_90px_rgba(2,8,23,0.10)] backdrop-blur-[18px] sm:px-10">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(37,99,235,0.16),transparent_55%),radial-gradient(circle_at_75%_35%,rgba(96,165,250,0.18),transparent_55%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.72),rgba(255,255,255,0.40))]" />
        <div className="relative grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <Reveal variant="blur">
            <div>
              <SectionHeading
                eyebrow="Resume"
                title="Download my latest professional resume."
                description="ATS-friendly, clean, and outcome-led."
              />
              <div className="mt-6 flex flex-wrap items-center gap-2">
                {resume.atsFriendly ? <Badge variant="glass">ATS Friendly</Badge> : null}
                <Badge variant="glass">Last updated: {resume.lastUpdated}</Badge>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} variant="blur">
            <div className="lg:flex lg:justify-end">
              <div className="sticky top-24 inline-flex items-center gap-3 rounded-[var(--radius)] border border-white/55 bg-white/60 p-4 shadow-[0_18px_60px_rgba(2,8,23,0.10)] backdrop-blur-[18px]">
                <Button asChild>
                  <a href="/resume.pdf" target="_blank" rel="noreferrer">
                    Download <Download />
                  </a>
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mt-16">
        <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal variant="blur">
            <Card className="overflow-hidden">
              <CardContent className="p-0">
                <div className="border-b border-white/55 bg-white/55 px-7 py-5 backdrop-blur-[18px]">
                  <div className="text-sm font-black tracking-tight text-foreground">
                    Resume preview
                  </div>
                  <div className="mt-1 text-sm font-medium text-muted-foreground">
                    Embedded PDF viewer (static file).
                  </div>
                </div>
                <div className="relative aspect-[3/4] w-full bg-white/40">
                  <iframe
                    title="Resume PDF"
                    src="/resume.pdf"
                    className="absolute inset-0 h-full w-full"
                  />
                </div>
              </CardContent>
            </Card>
          </Reveal>

          <div className="grid gap-4">
            {resume.sections.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.05} variant="blur">
                <Card>
                  <CardContent className="p-7">
                    <div className="text-xs font-black uppercase tracking-[0.22em] text-primary">
                      {s.title}
                    </div>
                    <div className="mt-4 grid gap-2 text-sm font-medium leading-7 text-muted-foreground">
                      {s.items.map((it) => (
                        <div key={it}>• {it}</div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
