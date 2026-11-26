import type { Metadata } from "next";
import { ArrowUpRight, Download } from "lucide-react";
import Link from "next/link";

import { PortraitFrame } from "@/components/hero/portrait-frame";
import { Reveal } from "@/components/motion/reveal";
import { SkillsGrid } from "@/components/sections/skills-grid";
import { SectionHeading } from "@/components/typography/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { home } from "@/data/home";
import { seo } from "@/data/seo";
import { site } from "@/data/site";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: seo.pages["/"].title,
  description: seo.pages["/"].description,
  canonicalPath: "/",
});

export default function Home() {
  const [namePart, rolePart] = home.hero.headline.split(" — ");

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-24 pt-10 sm:pt-14">
      <section className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-10 mx-auto h-[520px] max-w-5xl rounded-[48px] bg-[radial-gradient(circle_at_30%_20%,rgba(37,99,235,0.16),transparent_55%),radial-gradient(circle_at_70%_30%,rgba(96,165,250,0.18),transparent_55%)] blur-2xl"
        />

        <div className="relative grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/55 bg-white/65 px-4 py-2 text-xs font-black uppercase tracking-[0.20em] text-primary shadow-[0_14px_40px_rgba(2,8,23,0.10)] backdrop-blur-[18px]">
              {home.hero.eyebrow}
            </div>

            <h1 className="mt-6 text-4xl font-black tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              {namePart} —{" "}
              <span className="bg-[linear-gradient(135deg,#2563EB,#3B82F6)] bg-clip-text text-transparent">
                {rolePart}
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base font-medium leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              {home.hero.subheading}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="flex flex-wrap gap-3">
                <Button asChild withArrow>
                  <Link href={site.ctas.primary.href}>{site.ctas.primary.label}</Link>
                </Button>
                <Button asChild variant="glass">
                  <Link href={site.ctas.secondary.href}>
                    {site.ctas.secondary.label}
                  </Link>
                </Button>
              </div>
              <p className="text-xs font-semibold text-muted-foreground">
                {home.hero.recruiterNote}
              </p>
            </div>
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-10 rounded-[50px] bg-[radial-gradient(circle_at_50%_30%,rgba(37,99,235,0.18),transparent_60%)] blur-2xl"
            />
            <div className="relative mx-auto max-w-[400px]">
              <PortraitFrame
                initials="LP"
                src="/portrait.jpg"
                alt="Portrait of Lawchan Prakash Karmali, Social Media Manager"
              />
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="selected-outcomes-heading" className="mt-14">
        <h2 id="selected-outcomes-heading" className="sr-only">
          Selected experience and production outcomes
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {home.proofStats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.04} variant="blur">
              <Card className="h-full">
                <CardContent className="p-5">
                  <div className="text-2xl font-black tracking-tight text-foreground sm:text-3xl">
                    {stat.value}
                  </div>
                  <div className="mt-2 text-sm font-bold text-foreground">
                    {stat.label}
                  </div>
                  <div className="mt-1 text-xs font-medium leading-5 text-muted-foreground">
                    {stat.source}
                  </div>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mt-20">
        <Reveal variant="blur">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Evidence & Case Studies"
              title="Work across fintech and media teams."
              description="Reverse chronological roles with verified responsibilities, tools, and attributed outcomes."
            />
            <Link
              href="/experience"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-foreground"
            >
              Full work history <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {home.featuredWork.map((item, i) => (
            <Reveal key={item.name} delay={i * 0.05} variant="blur">
              <Link
                href={item.href}
                className="group flex h-full flex-col justify-between rounded-[var(--radius)] border border-white/55 bg-white/60 p-6 shadow-[0_18px_60px_rgba(2,8,23,0.10)] backdrop-blur-[18px] transition-[transform,box-shadow] hover:-translate-y-1 hover:shadow-[0_26px_90px_rgba(2,8,23,0.14)]"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-xs font-black uppercase tracking-[0.18em] text-primary">
                        {item.period}
                      </div>
                      <h3 className="mt-2 text-lg font-black tracking-tight text-foreground">
                        {item.name}
                      </h3>
                      <div className="mt-1 text-sm font-semibold text-muted-foreground">
                        {item.role}
                      </div>
                    </div>
                    <ArrowUpRight
                      className="mt-1 size-5 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground"
                      aria-hidden="true"
                    />
                  </div>

                  <p className="mt-4 text-sm font-medium leading-7 text-muted-foreground">
                    {item.intro}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-black/[0.06] pt-4">
                  <Badge variant="glass">{item.leadMetric}</Badge>
                  <Badge variant="soft">{item.platforms}</Badge>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mt-20">
        <Reveal variant="blur">
          <SectionHeading
            eyebrow="Skills & Tools"
            title="Capabilities organized by how I work."
            description="Strategy, platforms, production tools, and digital marketing tools used across roles."
          />
        </Reveal>

        <div className="mt-10">
          <SkillsGrid />
        </div>
      </section>

      <section className="mt-20">
        <div className="grid gap-4 lg:grid-cols-2">
          <Reveal variant="blur">
            <Card className="h-full">
              <CardContent className="flex h-full flex-col justify-between p-7">
                <div>
                  <div className="text-xs font-black uppercase tracking-[0.22em] text-primary">
                    Résumé & Education
                  </div>
                  <h2 className="mt-3 text-2xl font-black tracking-tight text-foreground">
                    Review my full background.
                  </h2>
                  <p className="mt-3 text-sm font-medium leading-7 text-muted-foreground">
                    {site.education.degree} ({site.education.year}),{" "}
                    {site.education.institution} · Based in {site.location}.
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button asChild withArrow>
                    <Link href="/resume">View Résumé</Link>
                  </Button>
                  <Button asChild variant="secondary">
                    <a
                      href="/resume.pdf"
                      download="Lawchan_Prakash_Karmali_Resume.pdf"
                    >
                      Download PDF <Download aria-hidden="true" />
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </Reveal>

          <Reveal delay={0.05} variant="blur">
            <Card className="h-full">
              <CardContent className="flex h-full flex-col justify-between p-7">
                <div>
                  <div className="text-xs font-black uppercase tracking-[0.22em] text-primary">
                    Contact
                  </div>
                  <h2 className="mt-3 text-2xl font-black tracking-tight text-foreground">
                    Hiring for a Social Media Manager?
                  </h2>
                  <p className="mt-3 text-sm font-medium leading-7 text-muted-foreground">
                    Reach out via email, LinkedIn, or WhatsApp for full-time,
                    remote, or hybrid opportunities.
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button asChild withArrow>
                    <Link href="/contact">Contact Page</Link>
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
                  <Button asChild variant="secondary">
                    <a href={`mailto:${site.contact.email}`}>Email</a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
