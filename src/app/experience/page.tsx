import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { ScrollLine } from "@/components/motion/scroll-line";
import { SectionHeading } from "@/components/typography/section-heading";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { experience } from "@/data/experience";
import { seo } from "@/data/seo";
import { createPageMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-jsonld";

export const metadata: Metadata = createPageMetadata({
  title: seo.pages["/experience"].title,
  description: seo.pages["/experience"].description,
  canonicalPath: "/experience",
});

export default function ExperiencePage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-24 pt-10">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Experience", path: "/experience" },
        ]}
      />
      <section className="relative overflow-hidden rounded-[44px] border border-white/55 bg-white/45 px-6 py-14 shadow-[0_26px_90px_rgba(2,8,23,0.10)] backdrop-blur-[18px] sm:px-10">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(96,165,250,0.20),transparent_55%),radial-gradient(circle_at_70%_40%,rgba(37,99,235,0.14),transparent_55%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.70),rgba(255,255,255,0.40))]" />
        <div className="relative">
          <Reveal variant="blur">
            <SectionHeading
              eyebrow="Experience"
              title="Professional Experience"
              description="Helping brands grow through creativity, strategy, and measurable digital marketing."
            />
          </Reveal>
        </div>
      </section>

      <section className="mt-20">
        <div className="relative">
          <div className="absolute left-1/2 top-0 hidden h-full w-1 -translate-x-1/2 lg:block">
            <ScrollLine orientation="vertical" className="h-full w-1" />
          </div>

          <div className="grid gap-10">
            {experience.map((item, i) => {
              const side =
                i % 2 === 0 ? "lg:pr-14 lg:justify-self-start" : "lg:pl-14 lg:justify-self-end";
              return (
                <Reveal key={item.company} delay={i * 0.05} variant="blur">
                  <div className={side}>
                    <Card className="max-w-xl transition-[transform,box-shadow] hover:-translate-y-1 hover:shadow-[0_26px_90px_rgba(2,8,23,0.14)]">
                      <CardContent className="p-7">
                        <div className="flex items-start justify-between gap-6">
                          <div>
                            <div className="text-lg font-black tracking-tight text-foreground">
                              {item.company}
                            </div>
                            <div className="mt-1 text-sm font-semibold text-muted-foreground">
                              {item.role}
                            </div>
                            <div className="mt-2 text-sm font-semibold text-muted-foreground">
                              {item.duration} · {item.location}
                            </div>
                          </div>
                          {item.highlight ? (
                            <div className="rounded-2xl border border-white/55 bg-white/55 px-4 py-3 text-right shadow-[0_14px_40px_rgba(2,8,23,0.10)] backdrop-blur-[18px]">
                              <div className="text-xs font-black uppercase tracking-[0.22em] text-primary">
                                {item.highlight.label}
                              </div>
                              <div className="mt-1 text-2xl font-black tracking-tight text-foreground">
                                {item.highlight.value}
                              </div>
                            </div>
                          ) : null}
                        </div>

                        <div className="mt-5 text-sm font-medium leading-7 text-muted-foreground">
                          {item.summary}
                        </div>

                        <div className="mt-6 grid gap-5">
                          <div>
                            <div className="text-xs font-black uppercase tracking-[0.22em] text-primary">
                              Responsibilities
                            </div>
                            <div className="mt-3 grid gap-2 text-sm font-medium leading-7 text-muted-foreground">
                              {item.responsibilities.map((r) => (
                                <div key={r}>• {r}</div>
                              ))}
                            </div>
                          </div>

                          <div>
                            <div className="text-xs font-black uppercase tracking-[0.22em] text-primary">
                              Achievements
                            </div>
                            <div className="mt-3 grid gap-2 text-sm font-medium leading-7 text-muted-foreground">
                              {item.achievements.map((a) => (
                                <div key={a}>• {a}</div>
                              ))}
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-2">
                            {item.skills.map((s) => (
                              <Badge key={s} variant="glass">
                                {s}
                              </Badge>
                            ))}
                            {item.tools.map((t) => (
                              <Badge key={t} variant="soft">
                                {t}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div className="mt-6">
                          <Link
                            href={item.caseStudyHref}
                            className="inline-flex items-center gap-1 text-sm font-semibold text-foreground/80 transition-colors hover:text-foreground"
                          >
                            View case study <ArrowUpRight className="size-4" />
                          </Link>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
