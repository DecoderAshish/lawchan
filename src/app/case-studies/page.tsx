import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/typography/section-heading";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { caseStudies } from "@/data/case-studies";
import { seo } from "@/data/seo";
import { createPageMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-jsonld";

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
      <section className="relative overflow-hidden rounded-[44px] border border-white/55 bg-white/45 px-6 py-14 shadow-[0_26px_90px_rgba(2,8,23,0.10)] backdrop-blur-[18px] sm:px-10">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_25%,rgba(37,99,235,0.16),transparent_55%),radial-gradient(circle_at_75%_35%,rgba(96,165,250,0.18),transparent_55%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.72),rgba(255,255,255,0.40))]" />
        <div className="relative">
          <Reveal variant="blur">
            <SectionHeading
              eyebrow="Case Studies"
              title="Real campaigns. Real strategy. Real outcomes."
              description="Each story is about systems: clarity, consistency, creative, and measurement."
            />
          </Reveal>
        </div>
      </section>

      <section className="mt-16">
        <div className="grid gap-4 lg:grid-cols-12">
          {caseStudies.map((cs, i) => {
            const span =
              i === 0
                ? "lg:col-span-7"
                : i === 1
                  ? "lg:col-span-5"
                  : "lg:col-span-12";
            return (
              <Reveal
                key={cs.slug}
                delay={i * 0.05}
                variant="blur"
                className={span}
              >
                <Link href={`/case-studies/${cs.slug}`} className="block h-full">
                  <Card className="group h-full overflow-hidden transition-[transform,box-shadow] hover:-translate-y-1 hover:shadow-[0_26px_90px_rgba(2,8,23,0.14)]">
                    <CardContent className="relative p-7">
                      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(37,99,235,0.16),transparent_55%),radial-gradient(circle_at_80%_80%,rgba(96,165,250,0.16),transparent_60%)] opacity-60 transition-opacity group-hover:opacity-80" />
                      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.65),rgba(255,255,255,0.30))]" />

                      <div className="relative flex items-start justify-between gap-6">
                        <div>
                          <div className="text-xs font-black uppercase tracking-[0.22em] text-primary">
                            {cs.industry}
                          </div>
                          <div className="mt-3 text-2xl font-black tracking-tight text-foreground">
                            {cs.brand}
                          </div>
                          <div className="mt-2 text-sm font-semibold text-muted-foreground">
                            {cs.role} · {cs.duration}
                          </div>
                          <div className="mt-4 max-w-xl text-sm font-medium leading-7 text-muted-foreground">
                            {cs.tagline}
                          </div>
                        </div>
                        <ArrowUpRight className="mt-1 size-5 text-muted-foreground transition-colors group-hover:text-foreground" />
                      </div>

                      <div className="relative mt-8 grid gap-3 sm:grid-cols-3">
                        {cs.results.slice(0, 3).map((r) => (
                          <div
                            key={r.label}
                            className="rounded-2xl border border-white/55 bg-white/45 px-4 py-3 backdrop-blur-[18px]"
                          >
                            <div className="text-xs font-black uppercase tracking-[0.22em] text-primary">
                              {r.label}
                            </div>
                            <div className="mt-1 text-lg font-black tracking-tight text-foreground">
                              {r.value}
                            </div>
                            {r.delta ? (
                              <div className="mt-1 text-xs font-semibold text-muted-foreground">
                                {r.delta}
                              </div>
                            ) : null}
                          </div>
                        ))}
                      </div>

                      <div className="relative mt-6 flex flex-wrap gap-2">
                        {cs.highlights.slice(0, 3).map((h) => (
                          <Badge key={h} variant="glass">
                            {h}
                          </Badge>
                        ))}
                      </div>

                      <div className="relative mt-7 inline-flex items-center gap-2 text-sm font-semibold text-foreground/80 transition-colors group-hover:text-foreground">
                        Read full story <ArrowUpRight className="size-4" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>
    </div>
  );
}
