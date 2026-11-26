import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

import { AnimatedCounter } from "@/components/motion/animated-counter";
import { Reveal } from "@/components/motion/reveal";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-jsonld";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { caseStudies } from "@/data/case-studies";
import { seo } from "@/data/seo";
import { site } from "@/data/site";
import { createPageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return caseStudies.map((cs) => ({ slug: cs.slug }));
}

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

  const otherStudies = caseStudies.filter((x) => x.slug !== cs.slug);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-24 pt-10">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Case Studies", path: "/case-studies" },
          { name: cs.brand, path: `/case-studies/${cs.slug}` },
        ]}
      />

      <div className="mb-6">
        <Link
          href="/case-studies"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" aria-hidden="true" /> All Case Studies
        </Link>
      </div>

      <section className="relative overflow-hidden rounded-[44px] border border-white/55 bg-white/50 px-6 py-14 shadow-[0_26px_90px_rgba(2,8,23,0.10)] backdrop-blur-[18px] sm:px-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(37,99,235,0.18),transparent_55%),radial-gradient(circle_at_70%_35%,rgba(96,165,250,0.18),transparent_55%),radial-gradient(circle_at_60%_90%,rgba(37,99,235,0.12),transparent_60%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.70),rgba(255,255,255,0.40))]"
        />

        <div className="relative grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/55 bg-white/65 px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-primary shadow-[0_14px_40px_rgba(2,8,23,0.10)] backdrop-blur-[18px]">
              Case Study · {cs.industry}
            </div>
            <h1 className="mt-6 text-4xl font-black tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              {cs.brand}
            </h1>
            <p className="mt-4 max-w-2xl text-base font-medium leading-8 text-muted-foreground sm:text-lg">
              {cs.tagline}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <Badge variant="glass">{cs.role}</Badge>
              <Badge variant="glass">{cs.duration}</Badge>
              <Badge variant="glass">{cs.location}</Badge>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            {cs.evidence.map((ev) => {
              const isPurePercent = /^\d+%$/.test(ev.value);
              return (
                <div
                  key={ev.label}
                  className="rounded-[var(--radius)] border border-white/55 bg-white/60 p-5 shadow-[0_18px_60px_rgba(2,8,23,0.10)] backdrop-blur-[18px]"
                >
                  <div className="text-xs font-black uppercase tracking-[0.20em] text-primary">
                    {ev.label}
                  </div>
                  <div className="mt-2 text-xl font-black tracking-tight text-foreground sm:text-2xl">
                    {isPurePercent ? (
                      <AnimatedCounter
                        value={Number(ev.value.replace("%", ""))}
                        format="percent"
                      />
                    ) : (
                      ev.value
                    )}
                  </div>
                  {ev.sourceNote ? (
                    <div className="mt-1.5 text-xs font-semibold text-muted-foreground">
                      {ev.sourceNote}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mt-16 grid gap-4 lg:grid-cols-2">
        <Reveal variant="blur">
          <Card className="h-full">
            <CardContent className="p-7">
              <div className="text-xs font-black uppercase tracking-[0.22em] text-primary">
                01 · Context
              </div>
              <h2 className="mt-3 text-xl font-black tracking-tight text-foreground">
                What the team needed
              </h2>
              <p className="mt-4 text-sm font-medium leading-7 text-muted-foreground">
                {cs.teamNeeded}
              </p>
            </CardContent>
          </Card>
        </Reveal>

        <Reveal delay={0.05} variant="blur">
          <Card className="h-full">
            <CardContent className="p-7">
              <div className="text-xs font-black uppercase tracking-[0.22em] text-primary">
                02 · Scope
              </div>
              <h2 className="mt-3 text-xl font-black tracking-tight text-foreground">
                What I owned
              </h2>
              <ul className="mt-4 grid gap-2 text-sm font-medium leading-7 text-muted-foreground">
                {cs.whatOwned.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </Reveal>

        <Reveal delay={0.08} variant="blur">
          <Card className="h-full">
            <CardContent className="p-7">
              <div className="text-xs font-black uppercase tracking-[0.22em] text-primary">
                03 · Execution
              </div>
              <h2 className="mt-3 text-xl font-black tracking-tight text-foreground">
                What I delivered
              </h2>
              <ul className="mt-4 grid gap-2 text-sm font-medium leading-7 text-muted-foreground">
                {cs.whatDelivered.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-2">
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
            </CardContent>
          </Card>
        </Reveal>

        <Reveal delay={0.12} variant="blur">
          <Card className="h-full">
            <CardContent className="p-7">
              <div className="text-xs font-black uppercase tracking-[0.22em] text-primary">
                04 · Verification
              </div>
              <h2 className="mt-3 text-xl font-black tracking-tight text-foreground">
                What the evidence shows
              </h2>
              <div className="mt-4 grid gap-3">
                {cs.evidence.map((ev) => (
                  <div
                    key={ev.label}
                    className="rounded-2xl border border-white/55 bg-white/55 px-4 py-3 backdrop-blur-[18px]"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-sm font-semibold text-muted-foreground">
                        {ev.label}
                      </span>
                      <span className="text-sm font-black tracking-tight text-foreground">
                        {ev.value}
                      </span>
                    </div>
                    {ev.sourceNote ? (
                      <div className="mt-1 text-xs font-medium text-muted-foreground">
                        {ev.sourceNote}
                      </div>
                    ) : null}
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs font-medium leading-6 text-muted-foreground">
                {cs.evidenceNote}
              </p>
            </CardContent>
          </Card>
        </Reveal>
      </section>

      <section className="mt-16">
        <div className="text-xs font-black uppercase tracking-[0.22em] text-primary">
          More Case Studies
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {otherStudies.map((other) => (
            <Link key={other.slug} href={`/case-studies/${other.slug}`} className="group block">
              <Card className="h-full transition-[transform,box-shadow] hover:-translate-y-1 hover:shadow-[0_26px_90px_rgba(2,8,23,0.14)]">
                <CardContent className="flex items-start justify-between gap-4 p-6">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-primary">
                      {other.duration}
                    </div>
                    <h3 className="mt-1 text-lg font-black tracking-tight text-foreground">
                      {other.brand}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-muted-foreground">
                      {other.role}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="mt-1 size-5 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground"
                    aria-hidden="true"
                  />
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <Reveal variant="blur">
          <Card>
            <CardContent className="p-8 sm:p-10">
              <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
                <div>
                  <div className="text-xs font-black uppercase tracking-[0.22em] text-primary">
                    Next Step
                  </div>
                  <h2 className="mt-3 text-2xl font-black tracking-tight text-foreground sm:text-3xl">
                    Review my résumé or start a conversation.
                  </h2>
                  <p className="mt-3 text-sm font-medium leading-7 text-muted-foreground">
                    Available for full-time, remote, and hybrid Social Media Manager
                    opportunities.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 lg:justify-end">
                  <Button asChild withArrow>
                    <Link href="/resume">View Résumé</Link>
                  </Button>
                  <Button asChild variant="secondary">
                    <Link href="/contact">Contact</Link>
                  </Button>
                  <Button asChild variant="secondary">
                    <a
                      href={site.contact.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      LinkedIn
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
