import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-jsonld";
import { SectionHeading } from "@/components/typography/section-heading";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { caseStudies } from "@/data/case-studies";
import { seo } from "@/data/seo";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: seo.pages["/case-studies"].title,
  description: seo.pages["/case-studies"].description,
  canonicalPath: "/case-studies",
});

export default function CaseStudiesPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-24 pt-10">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Case Studies", path: "/case-studies" },
        ]}
      />

      <section className="relative overflow-hidden rounded-[44px] border border-white/55 bg-white/50 px-6 py-14 shadow-[0_26px_90px_rgba(2,8,23,0.10)] backdrop-blur-[18px] sm:px-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_25%,rgba(37,99,235,0.16),transparent_55%),radial-gradient(circle_at_75%_35%,rgba(96,165,250,0.18),transparent_55%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.72),rgba(255,255,255,0.40))]"
        />
        <div className="relative">
          <SectionHeading
            as="h1"
            eyebrow="Case Studies"
            title="Evidence from recent teams."
            description="Each case study breaks down what the team needed, what I owned, what I delivered, and what the evidence shows."
          />
        </div>
      </section>

      <section className="mt-16">
        <div className="grid gap-5">
          {caseStudies.map((cs, i) => (
            <Reveal key={cs.slug} delay={i * 0.05} variant="blur">
              <Link href={`/case-studies/${cs.slug}`} className="block">
                <Card className="group overflow-hidden transition-[transform,box-shadow] hover:-translate-y-1 hover:shadow-[0_26px_90px_rgba(2,8,23,0.14)]">
                  <CardContent className="relative p-7 sm:p-8">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(37,99,235,0.12),transparent_55%),radial-gradient(circle_at_80%_80%,rgba(96,165,250,0.12),transparent_60%)] opacity-60 transition-opacity group-hover:opacity-80"
                    />

                    <div className="relative flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <div className="text-xs font-black uppercase tracking-[0.22em] text-primary">
                          {cs.industry} · {cs.duration}
                        </div>
                        <h2 className="mt-2 text-2xl font-black tracking-tight text-foreground">
                          {cs.brand}
                        </h2>
                        <div className="mt-1 text-sm font-semibold text-muted-foreground">
                          {cs.role} · {cs.location}
                        </div>
                        <p className="mt-4 max-w-2xl text-sm font-medium leading-7 text-muted-foreground">
                          {cs.summary}
                        </p>
                      </div>
                      <ArrowUpRight
                        className="mt-1 size-5 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground"
                        aria-hidden="true"
                      />
                    </div>

                    <div className="relative mt-7 grid gap-3 sm:grid-cols-3">
                      {cs.evidence.map((ev) => (
                        <div
                          key={ev.label}
                          className="rounded-2xl border border-white/55 bg-white/55 px-4 py-3 backdrop-blur-[18px]"
                        >
                          <div className="text-xs font-black uppercase tracking-[0.18em] text-primary">
                            {ev.label}
                          </div>
                          <div className="mt-1 text-base font-black tracking-tight text-foreground">
                            {ev.value}
                          </div>
                          {ev.sourceNote ? (
                            <div className="mt-1 text-xs font-medium text-muted-foreground">
                              {ev.sourceNote}
                            </div>
                          ) : null}
                        </div>
                      ))}
                    </div>

                    <div className="relative mt-6 flex flex-wrap items-center justify-between gap-4">
                      <div className="flex flex-wrap gap-2">
                        {cs.platforms.map((p) => (
                          <Badge key={p} variant="glass">
                            {p}
                          </Badge>
                        ))}
                        {cs.tools.map((t) => (
                          <Badge key={t} variant="soft">
                            {t}
                          </Badge>
                        ))}
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors group-hover:text-foreground">
                        Read case study{" "}
                        <ArrowUpRight className="size-4" aria-hidden="true" />
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
