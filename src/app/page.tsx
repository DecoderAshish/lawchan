import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { PortraitFrame } from "@/components/hero/portrait-frame";
import { AnimatedCounter } from "@/components/motion/animated-counter";
import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SectionHeading } from "@/components/typography/section-heading";
import { home } from "@/data/home";
import { site } from "@/data/site";
import { seo } from "@/data/seo";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: seo.pages["/"].title,
  description: seo.pages["/"].description,
  canonicalPath: "/",
});

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-24 pt-10 sm:pt-14">
      <section className="relative">
        <div className="absolute inset-x-0 -top-10 mx-auto h-[520px] max-w-5xl rounded-[48px] bg-[radial-gradient(circle_at_30%_20%,rgba(37,99,235,0.16),transparent_55%),radial-gradient(circle_at_70%_30%,rgba(96,165,250,0.18),transparent_55%)] blur-2xl" />

        <div className="relative grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/55 bg-white/55 px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-primary shadow-[0_14px_40px_rgba(2,8,23,0.10)] backdrop-blur-[18px]">
              {home.hero.eyebrow}
            </div>

            <h1 className="mt-6 text-4xl font-black tracking-tight text-foreground sm:text-6xl">
              {home.hero.headline.split("Content, Creativity & Strategy").map((part, idx) =>
                idx === 0 ? (
                  <span key={idx}>
                    {part}
                    <span className="bg-[linear-gradient(135deg,#2563EB,#60A5FA)] bg-clip-text text-transparent">
                      Content, Creativity & Strategy
                    </span>
                  </span>
                ) : (
                  <span key={idx}>{part}</span>
                )
              )}
            </h1>

            <p className="mt-5 max-w-xl text-base font-medium leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              {home.hero.subheading}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="flex gap-3">
                <Button asChild withArrow>
                  <Link href={site.ctas.primary.href}>{site.ctas.primary.label}</Link>
                </Button>
                <Button asChild variant="glass">
                  <Link href={site.ctas.secondary.href}>
                    {site.ctas.secondary.label}
                  </Link>
                </Button>
              </div>
              <div className="text-xs font-semibold text-muted-foreground">
                {home.hero.recruiterNote}
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-10 rounded-[50px] bg-[radial-gradient(circle_at_50%_30%,rgba(37,99,235,0.18),transparent_60%)] blur-2xl" />
            <div className="relative mx-auto max-w-[420px]">
              <PortraitFrame initials="LP" src="/portrait.jpg" alt="Lawchan portrait" />
            </div>
          </div>
        </div>
      </section>

      <section className="mt-14">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {home.stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.05} variant="blur">
              <Card className="h-full">
                <CardContent className="p-5">
                  <div className="text-3xl font-black tracking-tight text-foreground">
                    <AnimatedCounter
                      value={s.value}
                      format={s.suffix === "%" ? "percent" : "int"}
                      suffix={s.suffix === "%" ? undefined : s.suffix}
                    />
                  </div>
                  <div className="mt-2 text-sm font-semibold text-muted-foreground">
                    {s.label}
                  </div>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mt-20">
        <div className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal variant="blur">
            <SectionHeading
              eyebrow="About"
              title="Story-first. Data-backed. Always growth."
              description="I treat social like a product surface — every piece of content has a purpose, a hypothesis, and a measurable outcome."
            />
          </Reveal>

          <div className="grid gap-4">
            <Reveal delay={0.05} variant="blur">
              <Card>
                <CardContent className="p-6">
                  <div className="text-sm font-black tracking-tight text-foreground">
                    How I work
                  </div>
                  <div className="mt-3 grid gap-2 text-sm font-medium leading-7 text-muted-foreground">
                    <div>
                      <span className="font-semibold text-foreground">
                        Strategy → Execution → Reporting
                      </span>{" "}
                      with a weekly feedback loop.
                    </div>
                    <div>
                      Built for short-form video, brand storytelling, and
                      conversion-aware content.
                    </div>
                    <div>
                      Clear communication, clean workflows, and fast iterations.
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Reveal>

            <Reveal delay={0.12} variant="blur">
              <Card>
                <CardContent className="p-6">
                  <div className="flex flex-wrap gap-2">
                    {home.tags.map((t) => (
                      <Badge key={t} variant="glass">
                        {t}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="mt-20">
        <Reveal variant="blur">
          <SectionHeading
            eyebrow="Brands"
            title="Trusted by teams building real momentum."
            description="A small list on purpose — deeper work, stronger outcomes."
          />
        </Reveal>

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {home.brands.map((b, i) => (
            <Reveal key={b.name} delay={i * 0.06} variant="blur">
              <a
                href={b.href}
                className="group block rounded-[var(--radius)] border border-white/55 bg-white/55 p-6 shadow-[0_18px_60px_rgba(2,8,23,0.10)] backdrop-blur-[18px] transition-[transform,box-shadow] hover:-translate-y-1 hover:shadow-[0_26px_90px_rgba(2,8,23,0.14)]"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-lg font-black tracking-tight text-foreground">
                      {b.name}
                    </div>
                    <div className="mt-2 text-sm font-medium leading-7 text-muted-foreground">
                      {b.intro}
                    </div>
                  </div>
                  <ArrowUpRight className="mt-1 size-5 text-muted-foreground transition-colors group-hover:text-foreground" />
                </div>
                <div className="mt-6 h-10 rounded-2xl border border-white/55 bg-white/35" />
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mt-20">
        <Reveal variant="blur">
          <SectionHeading
            eyebrow="Services"
            title="Everything needed to grow a brand — end to end."
            description="Strategy, creative, and reporting — built into one consistent system."
          />
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {home.services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.03} variant="blur">
              <Card className="h-full">
                <CardContent className="flex h-full items-start gap-4 p-6">
                  <div className="grid size-11 place-items-center rounded-2xl border border-white/55 bg-white/55 shadow-[0_14px_40px_rgba(2,8,23,0.10)] backdrop-blur-[18px]">
                    <s.icon className="size-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm font-black tracking-tight text-foreground">
                      {s.title}
                    </div>
                    <div className="mt-2 text-sm font-medium leading-7 text-muted-foreground">
                      Built for consistency, clarity, and measurable uplift.
                    </div>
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
            eyebrow="Proof"
            title="Testimonials that focus on outcomes."
            description="The best feedback is repeatable growth — and clear process."
          />
        </Reveal>

        <div className="mt-10 grid gap-4 lg:grid-cols-2">
          {home.testimonials.map((t, i) => (
            <Reveal key={t.quote} delay={i * 0.06} variant="blur">
              <Card className="h-full">
                <CardContent className="p-7">
                  <div className="text-base font-semibold leading-8 text-foreground">
                    “{t.quote}”
                  </div>
                  <div className="mt-5 text-sm font-black tracking-tight text-foreground">
                    {t.name}
                  </div>
                  <div className="mt-1 text-sm font-semibold text-muted-foreground">
                    {t.role}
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
                  Resume
                </div>
                <div className="mt-3 text-2xl font-black tracking-tight text-foreground">
                  Want the full story in one page?
                </div>
                <div className="mt-3 text-sm font-medium leading-7 text-muted-foreground">
                  Download a clean, recruiter-friendly resume — experience,
                  tools, and outcomes.
                </div>
                <div className="mt-6">
                  <a
                    href="/resume"
                    className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground shadow-[0_18px_40px_rgba(37,99,235,0.22)] transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-[0_24px_60px_rgba(37,99,235,0.28)]"
                  >
                    Download Resume
                  </a>
                </div>
              </CardContent>
            </Card>
          </Reveal>

          <Reveal delay={0.06} variant="blur">
            <Card className="h-full">
              <CardContent className="p-7">
                <div className="text-xs font-black uppercase tracking-[0.22em] text-primary">
                  Contact
                </div>
                <div className="mt-3 text-2xl font-black tracking-tight text-foreground">
                  Let’s grow your next campaign.
                </div>
                <div className="mt-3 text-sm font-medium leading-7 text-muted-foreground">
                  If you need a Social Media Manager who’s strategic, creative,
                  and analytics-driven — I’m ready.
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href="/contact"
                    className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground shadow-[0_18px_40px_rgba(37,99,235,0.22)] transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-[0_24px_60px_rgba(37,99,235,0.28)]"
                  >
                    Contact
                  </a>
                  <a
                    href={site.contact.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-12 items-center justify-center rounded-full border border-white/55 bg-white/65 px-7 text-sm font-semibold text-foreground shadow-[0_16px_36px_rgba(2,8,23,0.10)] backdrop-blur-[18px] transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-[0_24px_60px_rgba(2,8,23,0.14)]"
                  >
                    LinkedIn
                  </a>
                  <a
                    href={site.contact.whatsapp}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-12 items-center justify-center rounded-full border border-white/55 bg-white/65 px-7 text-sm font-semibold text-foreground shadow-[0_16px_36px_rgba(2,8,23,0.10)] backdrop-blur-[18px] transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-[0_24px_60px_rgba(2,8,23,0.14)]"
                  >
                    WhatsApp
                  </a>
                </div>
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
