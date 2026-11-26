import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { PortraitFrame } from "@/components/hero/portrait-frame";
import { Reveal } from "@/components/motion/reveal";
import { ScrollLine } from "@/components/motion/scroll-line";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-jsonld";
import { ProfileJsonLd } from "@/components/seo/profile-jsonld";
import { SectionHeading } from "@/components/typography/section-heading";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { about } from "@/data/about";
import { seo } from "@/data/seo";
import { site } from "@/data/site";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: seo.pages["/about"].title,
  description: seo.pages["/about"].description,
  canonicalPath: "/about",
  openGraphType: "profile",
});

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-24 pt-10">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ]}
      />
      <ProfileJsonLd />

      <section className="relative overflow-hidden rounded-[44px] border border-white/55 bg-white/50 px-6 py-14 shadow-[0_26px_90px_rgba(2,8,23,0.10)] backdrop-blur-[18px] sm:px-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(37,99,235,0.18),transparent_55%),radial-gradient(circle_at_70%_30%,rgba(96,165,250,0.18),transparent_55%),radial-gradient(circle_at_60%_90%,rgba(37,99,235,0.12),transparent_60%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.70),rgba(255,255,255,0.40))]"
        />

        <div className="relative grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <div className="inline-flex items-center rounded-full border border-white/55 bg-white/65 px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-primary shadow-[0_14px_40px_rgba(2,8,23,0.10)] backdrop-blur-[18px]">
              {about.hero.eyebrow}
            </div>
            <h1 className="mt-6 text-4xl font-black tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              {about.hero.title}
            </h1>
            <p className="mt-4 max-w-2xl text-base font-medium leading-8 text-muted-foreground sm:text-lg">
              {about.hero.subtitle}
            </p>
            <p className="mt-5 max-w-2xl text-sm font-semibold leading-7 text-foreground/85">
              {about.hero.highlight}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild withArrow>
                <Link href="/resume">View Résumé</Link>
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

          <div className="mx-auto w-full max-w-[400px]">
            <PortraitFrame
              src="/portrait.jpg"
              alt="Portrait of Lawchan Prakash Karmali, Social Media Manager"
            />
          </div>
        </div>
      </section>

      <section className="mt-16">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {about.highlights.map((item, i) => (
            <Reveal key={item.label} delay={i * 0.04} variant="blur">
              <Card className="h-full">
                <CardContent className="p-6">
                  <div className="text-xs font-black uppercase tracking-[0.20em] text-primary">
                    {item.label}
                  </div>
                  <div className="mt-2 text-sm font-bold leading-6 text-foreground">
                    {item.value}
                  </div>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mt-20">
        <Reveal variant="blur">
          <SectionHeading
            eyebrow="Workflow"
            title="How I plan, produce, and optimize content."
            description="A repeatable 3-step loop focused on output quality and observable signals."
          />
        </Reveal>

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {about.approach.map((item, i) => (
            <Reveal key={item.step} delay={i * 0.05} variant="blur">
              <Card className="h-full">
                <CardContent className="p-7">
                  <div className="text-xs font-black uppercase tracking-[0.22em] text-primary">
                    {item.step}
                  </div>
                  <h3 className="mt-3 text-lg font-black tracking-tight text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm font-medium leading-7 text-muted-foreground">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mt-20">
        <Reveal variant="blur">
          <SectionHeading
            eyebrow="Work Timeline"
            title="Experience across fintech and media."
            description="Listed in reverse chronological order by start date."
          />
        </Reveal>

        <div className="mt-10">
          <div className="hidden lg:block">
            <ScrollLine orientation="horizontal" className="h-1 w-full" />
            <div className="mt-10 grid grid-cols-3 gap-4">
              {about.timeline.map((t, i) => (
                <Reveal key={`${t.company}-${t.role}`} delay={i * 0.05} variant="blur">
                  <Link href={t.href} className="group block h-full">
                    <Card className="h-full transition-[transform,box-shadow] hover:-translate-y-1 hover:shadow-[0_26px_90px_rgba(2,8,23,0.14)]">
                      <CardContent className="flex h-full flex-col justify-between p-7">
                        <div>
                          <div className="text-xs font-black uppercase tracking-[0.20em] text-primary">
                            {t.period}
                          </div>
                          <h3 className="mt-3 text-lg font-black tracking-tight text-foreground">
                            {t.company}
                          </h3>
                          <div className="mt-1 text-sm font-semibold text-muted-foreground">
                            {t.role}
                          </div>
                          <p className="mt-4 text-sm font-medium leading-7 text-muted-foreground">
                            {t.note}
                          </p>
                        </div>
                        <div className="mt-5 inline-flex items-center gap-1 text-xs font-bold text-primary">
                          Read case study{" "}
                          <ArrowUpRight className="size-3.5" aria-hidden="true" />
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="lg:hidden">
            <div className="relative grid gap-4 pl-6">
              <div className="absolute left-2 top-0 h-full w-1">
                <ScrollLine orientation="vertical" className="h-full w-1" />
              </div>
              {about.timeline.map((t, i) => (
                <Reveal key={`${t.company}-${t.role}`} delay={i * 0.05} variant="blur">
                  <Link href={t.href} className="block">
                    <Card>
                      <CardContent className="p-7">
                        <div className="text-xs font-black uppercase tracking-[0.20em] text-primary">
                          {t.period}
                        </div>
                        <h3 className="mt-3 text-lg font-black tracking-tight text-foreground">
                          {t.company}
                        </h3>
                        <div className="mt-1 text-sm font-semibold text-muted-foreground">
                          {t.role}
                        </div>
                        <p className="mt-4 text-sm font-medium leading-7 text-muted-foreground">
                          {t.note}
                        </p>
                      </CardContent>
                    </Card>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
