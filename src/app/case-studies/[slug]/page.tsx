import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { AnimatedCounter } from "@/components/motion/animated-counter";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/typography/section-heading";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { caseStudies } from "@/data/case-studies";
import { site } from "@/data/site";
import { seo } from "@/data/seo";
import { createPageMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-jsonld";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cs = caseStudies.find((x) => x.slug === slug);
  if (!cs) {
    return createPageMetadata({
      title: seo.pages["/case-studies"].title,
      description: seo.pages["/case-studies"].description,
      canonicalPath: "/case-studies",
    });
  }

  return createPageMetadata({
    title: `${cs.brand} Case Study | Lawchan Prakash Karmali`,
    description: cs.summary,
    canonicalPath: `/case-studies/${cs.slug}`,
  });
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cs = caseStudies.find((x) => x.slug === slug);
  if (!cs) notFound();

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-24 pt-10">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Case Studies", path: "/case-studies" },
          { name: cs.brand, path: `/case-studies/${cs.slug}` },
        ]}
      />
      <section className="relative overflow-hidden rounded-[44px] border border-white/55 bg-white/45 px-6 py-14 shadow-[0_26px_90px_rgba(2,8,23,0.10)] backdrop-blur-[18px] sm:px-10">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(37,99,235,0.18),transparent_55%),radial-gradient(circle_at_70%_35%,rgba(96,165,250,0.18),transparent_55%),radial-gradient(circle_at_60%_90%,rgba(37,99,235,0.12),transparent_60%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.70),rgba(255,255,255,0.40))]" />

        <div className="relative grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <Reveal variant="blur">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/55 bg-white/60 px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-primary shadow-[0_14px_40px_rgba(2,8,23,0.10)] backdrop-blur-[18px]">
                Case Study
              </div>
              <h1 className="mt-6 text-4xl font-black tracking-tight text-foreground sm:text-6xl">
                {cs.brand}
              </h1>
              <p className="mt-4 max-w-2xl text-base font-medium leading-8 text-muted-foreground sm:text-lg">
                {cs.tagline}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-2">
                <Badge variant="glass">{cs.role}</Badge>
                <Badge variant="glass">{cs.duration}</Badge>
                <Badge variant="glass">{cs.industry}</Badge>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} variant="blur">
            <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
              {cs.results.slice(0, 3).map((r) => (
                <div
                  key={r.label}
                  className="rounded-[var(--radius)] border border-white/55 bg-white/55 p-5 shadow-[0_18px_60px_rgba(2,8,23,0.10)] backdrop-blur-[18px]"
                >
                  <div className="text-xs font-black uppercase tracking-[0.22em] text-primary">
                    {r.label}
                  </div>
                  <div className="mt-2 text-2xl font-black tracking-tight text-foreground">
                    {r.value.endsWith("%") ? (
                      <AnimatedCounter value={Number(r.value.replace("%", ""))} format="percent" />
                    ) : (
                      r.value
                    )}
                  </div>
                  {r.delta ? (
                    <div className="mt-2 text-xs font-semibold text-muted-foreground">
                      {r.delta}
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mt-20">
        <div className="grid gap-4 lg:grid-cols-2">
          <Reveal variant="blur">
            <Card className="h-full">
              <CardContent className="p-7">
                <SectionHeading
                  eyebrow="Overview"
                  title="Project overview"
                  description={cs.summary}
                />
                <div className="mt-6 grid gap-4 text-sm font-medium leading-7 text-muted-foreground">
                  <div>
                    <span className="font-semibold text-foreground">Objective:</span>{" "}
                    {cs.objective}
                  </div>
                  <div>
                    <span className="font-semibold text-foreground">Challenge:</span>{" "}
                    {cs.challenge}
                  </div>
                </div>
              </CardContent>
            </Card>
          </Reveal>

          <Reveal delay={0.06} variant="blur">
            <Card className="h-full">
              <CardContent className="p-7">
                <div className="text-xs font-black uppercase tracking-[0.22em] text-primary">
                  Signals
                </div>
                <div className="mt-5 grid gap-3">
                  {cs.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="flex items-center justify-between rounded-2xl border border-white/55 bg-white/45 px-4 py-3 backdrop-blur-[18px]"
                    >
                      <div className="text-sm font-semibold text-muted-foreground">
                        {m.label}
                      </div>
                      <Badge variant="glass">{m.value}</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </section>

      <section className="mt-20">
        <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal variant="blur">
            <Card className="h-full">
              <CardContent className="p-7">
                <div className="text-xs font-black uppercase tracking-[0.22em] text-primary">
                  Strategy
                </div>
                <div className="mt-5 grid gap-2 text-sm font-medium leading-7 text-muted-foreground">
                  {cs.strategy.map((s) => (
                    <div key={s}>• {s}</div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </Reveal>
          <Reveal delay={0.06} variant="blur">
            <Card className="h-full">
              <CardContent className="p-7">
                <div className="text-xs font-black uppercase tracking-[0.22em] text-primary">
                  Execution
                </div>
                <div className="mt-5 grid gap-2 text-sm font-medium leading-7 text-muted-foreground">
                  {cs.execution.map((e) => (
                    <div key={e}>• {e}</div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </section>

      <section className="mt-20">
        <Reveal variant="blur">
          <SectionHeading
            eyebrow="Gallery"
            title="Content previews (placeholders)"
            description="Replace with real screenshots / reels once assets are added."
          />
        </Reveal>

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {cs.gallery.map((g, i) => (
            <Reveal key={g.label} delay={i * 0.05} variant="blur">
              <Card className="h-full">
                <CardContent className="p-7">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="text-sm font-black tracking-tight text-foreground">
                        {g.label}
                      </div>
                      <div className="mt-1 text-sm font-semibold text-muted-foreground">
                        {g.items} items
                      </div>
                    </div>
                    <Badge variant="glass">Preview</Badge>
                  </div>
                  <div className="mt-6 grid grid-cols-3 gap-3">
                    {Array.from({ length: 6 }).map((_, idx) => (
                      <div
                        key={idx}
                        className="aspect-square rounded-2xl border border-white/55 bg-white/40 shadow-[0_14px_40px_rgba(2,8,23,0.08)] backdrop-blur-[18px]"
                      />
                    ))}
                  </div>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mt-20">
        <div className="grid gap-4 lg:grid-cols-2">
          <Reveal variant="blur">
            <Card className="h-full">
              <CardContent className="p-7">
                <div className="text-xs font-black uppercase tracking-[0.22em] text-primary">
                  Results
                </div>
                <div className="mt-5 grid gap-3">
                  {cs.results.map((r) => (
                    <div
                      key={r.label}
                      className="rounded-2xl border border-white/55 bg-white/45 px-5 py-4 backdrop-blur-[18px]"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div className="text-sm font-semibold text-muted-foreground">
                          {r.label}
                        </div>
                        <div className="text-sm font-black tracking-tight text-foreground">
                          {r.value}
                        </div>
                      </div>
                      <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-black/[0.06]">
                        <div className="h-full w-2/3 rounded-full bg-[linear-gradient(135deg,rgba(37,99,235,0.75),rgba(96,165,250,0.65))]" />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </Reveal>

          <Reveal delay={0.06} variant="blur">
            <Card className="h-full">
              <CardContent className="p-7">
                <div className="text-xs font-black uppercase tracking-[0.22em] text-primary">
                  Lessons learned
                </div>
                <div className="mt-5 grid gap-2 text-sm font-medium leading-7 text-muted-foreground">
                  {cs.lessons.map((l) => (
                    <div key={l}>• {l}</div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </section>

      <section className="mt-20">
        <Reveal variant="blur">
          <Card>
            <CardContent className="p-10 sm:p-12">
              <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
                <div>
                  <div className="text-xs font-black uppercase tracking-[0.22em] text-primary">
                    Recruiter CTA
                  </div>
                  <div className="mt-4 text-3xl font-black tracking-tight text-foreground sm:text-4xl">
                    Interested in working together?
                  </div>
                  <div className="mt-4 text-sm font-medium leading-7 text-muted-foreground">
                    Download the resume or reach out directly — I’ll respond with
                    availability and next steps.
                  </div>
                </div>
                <div className="flex flex-wrap gap-3 lg:justify-end">
                  <Button asChild>
                    <a href="/resume">Download Resume</a>
                  </Button>
                  <Button asChild variant="secondary">
                    <a href={site.contact.linkedin} target="_blank" rel="noreferrer">
                      LinkedIn
                    </a>
                  </Button>
                  <Button asChild variant="secondary">
                    <a href={site.contact.whatsapp} target="_blank" rel="noreferrer">
                      WhatsApp
                    </a>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </Reveal>
      </section>
    </div>
  );
}
