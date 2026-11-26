import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { ScrollLine } from "@/components/motion/scroll-line";
import { SkillsGrid } from "@/components/sections/skills-grid";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-jsonld";
import { SectionHeading } from "@/components/typography/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { experience } from "@/data/experience";
import { seo } from "@/data/seo";
import { site } from "@/data/site";
import { createPageMetadata } from "@/lib/seo";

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

      <section className="relative overflow-hidden rounded-[44px] border border-white/55 bg-white/50 px-6 py-14 shadow-[0_26px_90px_rgba(2,8,23,0.10)] backdrop-blur-[18px] sm:px-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(96,165,250,0.20),transparent_55%),radial-gradient(circle_at_70%_40%,rgba(37,99,235,0.14),transparent_55%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.70),rgba(255,255,255,0.40))]"
        />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            as="h1"
            eyebrow="Work History"
            title="Professional Experience"
            description="Around 2 years of practical experience across social media management, short-form video, and performance reporting in fintech and media."
          />
          <Button asChild withArrow>
            <Link href="/resume">View Résumé</Link>
          </Button>
        </div>
      </section>

      <section className="mt-16">
        <div className="relative">
          <div className="absolute left-1/2 top-0 hidden h-full w-1 -translate-x-1/2 lg:block">
            <ScrollLine orientation="vertical" className="h-full w-1" />
          </div>

          <div className="grid gap-10">
            {experience.map((item, i) => {
              const side =
                i % 2 === 0
                  ? "lg:pr-14 lg:justify-self-start"
                  : "lg:pl-14 lg:justify-self-end";
              return (
                <Reveal key={item.company} delay={i * 0.05} variant="blur">
                  <div className={side}>
                    <Card className="max-w-xl transition-[transform,box-shadow] hover:-translate-y-1 hover:shadow-[0_26px_90px_rgba(2,8,23,0.14)]">
                      <CardContent className="p-7">
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                          <div>
                            <div className="text-xs font-black uppercase tracking-[0.20em] text-primary">
                              {item.industry}
                            </div>
                            <h2 className="mt-2 text-xl font-black tracking-tight text-foreground">
                              {item.company}
                            </h2>
                            <div className="mt-1 text-sm font-bold text-foreground/85">
                              {item.role}
                            </div>
                            <div className="mt-1 text-sm font-semibold text-muted-foreground">
                              {item.duration} · {item.location}
                            </div>
                          </div>
                          {item.highlight ? (
                            <div className="shrink-0 rounded-2xl border border-white/55 bg-white/65 px-4 py-3 text-left shadow-[0_14px_40px_rgba(2,8,23,0.10)] backdrop-blur-[18px] sm:text-right">
                              <div className="text-xs font-black uppercase tracking-[0.20em] text-primary">
                                {item.highlight.label}
                              </div>
                              <div className="mt-1 text-xl font-black tracking-tight text-foreground">
                                {item.highlight.value}
                              </div>
                            </div>
                          ) : null}
                        </div>

                        <p className="mt-5 text-sm font-medium leading-7 text-muted-foreground">
                          {item.summary}
                        </p>

                        <div className="mt-6 grid gap-5">
                          <div>
                            <h3 className="text-xs font-black uppercase tracking-[0.22em] text-primary">
                              Responsibilities
                            </h3>
                            <ul className="mt-3 grid gap-2 text-sm font-medium leading-7 text-muted-foreground">
                              {item.responsibilities.map((r) => (
                                <li key={r}>• {r}</li>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <h3 className="text-xs font-black uppercase tracking-[0.22em] text-primary">
                              Reported Outcomes
                            </h3>
                            <ul className="mt-3 grid gap-2 text-sm font-medium leading-7 text-muted-foreground">
                              {item.outcomes.map((o) => (
                                <li key={o}>• {o}</li>
                              ))}
                            </ul>
                          </div>

                          <div className="flex flex-wrap gap-2">
                            {item.platforms.map((p) => (
                              <Badge key={p} variant="glass">
                                {p}
                              </Badge>
                            ))}
                            {item.tools.map((t) => (
                              <Badge key={t} variant="soft">
                                {t}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div className="mt-6 border-t border-black/[0.06] pt-4">
                          <Link
                            href={item.caseStudyHref}
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-foreground"
                          >
                            View {item.company} case study{" "}
                            <ArrowUpRight className="size-4" aria-hidden="true" />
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

      <section className="mt-20">
        <Reveal variant="blur">
          <SectionHeading
            eyebrow="Skills & Education"
            title="Tools, platforms, and academic background."
            description="Grouped by skill category with accurate experience level."
          />
        </Reveal>

        <div className="mt-10 grid gap-6">
          <SkillsGrid />

          <Card>
            <CardContent className="flex flex-col gap-4 p-7 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="text-xs font-black uppercase tracking-[0.22em] text-primary">
                  Education
                </div>
                <h3 className="mt-2 text-lg font-black tracking-tight text-foreground">
                  {site.education.degree}
                </h3>
                <p className="mt-1 text-sm font-semibold text-muted-foreground">
                  {site.education.institution}, {site.education.location} ·{" "}
                  {site.education.year}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {site.languages.map((lang) => (
                  <Badge key={lang.name} variant="glass">
                    {lang.name}: {lang.level}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
