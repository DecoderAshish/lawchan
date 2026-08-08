import type { Metadata } from "next";

import { AnimatedCounter } from "@/components/motion/animated-counter";
import { Reveal } from "@/components/motion/reveal";
import { ScrollLine } from "@/components/motion/scroll-line";
import { PortraitFrame } from "@/components/hero/portrait-frame";
import { SectionHeading } from "@/components/typography/section-heading";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { about } from "@/data/about";
import { seo } from "@/data/seo";
import { createPageMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-jsonld";

export const metadata: Metadata = createPageMetadata({
  title: seo.pages["/about"].title,
  description: seo.pages["/about"].description,
  canonicalPath: "/about",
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
      <section className="relative overflow-hidden rounded-[44px] border border-white/55 bg-white/45 px-6 py-14 shadow-[0_26px_90px_rgba(2,8,23,0.10)] backdrop-blur-[18px] sm:px-10">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(37,99,235,0.18),transparent_55%),radial-gradient(circle_at_70%_30%,rgba(96,165,250,0.18),transparent_55%),radial-gradient(circle_at_60%_90%,rgba(37,99,235,0.12),transparent_60%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.70),rgba(255,255,255,0.40))]" />

        <div className="relative grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <Reveal variant="blur">
            <div>
              <div className="inline-flex items-center rounded-full border border-white/55 bg-white/60 px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-primary shadow-[0_14px_40px_rgba(2,8,23,0.10)] backdrop-blur-[18px]">
                About
              </div>
              <h1 className="mt-6 text-4xl font-black tracking-tight text-foreground sm:text-6xl">
                {about.hero.title}
              </h1>
              <p className="mt-4 max-w-2xl text-base font-medium leading-8 text-muted-foreground sm:text-lg">
                {about.hero.subtitle}
              </p>
              <p className="mt-6 max-w-2xl text-sm font-semibold leading-7 text-foreground/80">
                {about.hero.highlight}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08} variant="blur">
            <div className="mx-auto w-full max-w-[420px]">
              <PortraitFrame src="/portrait.jpg" alt="Lawchan portrait" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mt-20">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <Reveal variant="blur">
            <SectionHeading
              eyebrow="Who Am I?"
              title={about.story.title}
              description="A professional story focused on how I think, how I work, and what I optimize for."
            />
          </Reveal>

          <div className="grid gap-4">
            <Reveal delay={0.05} variant="blur">
              <Card>
                <CardContent className="p-7">
                  <div className="grid gap-2 text-sm font-medium leading-7 text-muted-foreground">
                    {about.story.points.map((p) => (
                      <div key={p}>
                        <span className="text-foreground">•</span> {p}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </Reveal>

            <Reveal delay={0.1} variant="blur">
              <Card>
                <CardContent className="p-7">
                  <div className="text-sm font-black tracking-tight text-foreground">
                    Strength tags
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {about.beliefs.map((b) => (
                      <Badge key={b.title} variant="glass">
                        {b.title}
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
            eyebrow="Career Journey"
            title="A timeline built around outcomes."
            description="Horizontal on desktop, vertical on mobile — animated as you scroll."
          />
        </Reveal>

        <div className="mt-10">
          <div className="hidden lg:block">
            <ScrollLine orientation="horizontal" className="h-1 w-full" />
            <div className="mt-10 grid grid-cols-3 gap-4">
              {about.timeline.map((t, i) => (
                <Reveal key={`${t.company}-${t.role}`} delay={i * 0.05} variant="blur">
                  <Card className="h-full transition-[transform,box-shadow] hover:-translate-y-1 hover:shadow-[0_26px_90px_rgba(2,8,23,0.14)]">
                    <CardContent className="p-7">
                      <div className="text-xs font-black uppercase tracking-[0.22em] text-primary">
                        {t.year}
                      </div>
                      <div className="mt-3 text-lg font-black tracking-tight text-foreground">
                        {t.role}
                      </div>
                      <div className="mt-1 text-sm font-semibold text-muted-foreground">
                        {t.company}
                      </div>
                      <div className="mt-4 text-sm font-medium leading-7 text-muted-foreground">
                        {t.note}
                      </div>
                    </CardContent>
                  </Card>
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
                  <Card className="transition-[transform,box-shadow] hover:-translate-y-1 hover:shadow-[0_26px_90px_rgba(2,8,23,0.14)]">
                    <CardContent className="p-7">
                      <div className="text-xs font-black uppercase tracking-[0.22em] text-primary">
                        {t.year}
                      </div>
                      <div className="mt-3 text-lg font-black tracking-tight text-foreground">
                        {t.role}
                      </div>
                      <div className="mt-1 text-sm font-semibold text-muted-foreground">
                        {t.company}
                      </div>
                      <div className="mt-4 text-sm font-medium leading-7 text-muted-foreground">
                        {t.note}
                      </div>
                    </CardContent>
                  </Card>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mt-20">
        <Reveal variant="blur">
          <SectionHeading
            eyebrow="What I Believe"
            title="Six principles that shape my work."
            description="Glass bento cards with hover lift and clear intent."
          />
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {about.beliefs.map((b, i) => (
            <Reveal key={b.title} delay={i * 0.04} variant="blur">
              <Card className="h-full transition-[transform,box-shadow] hover:-translate-y-1 hover:shadow-[0_26px_90px_rgba(2,8,23,0.14)]">
                <CardContent className="flex h-full items-start gap-4 p-7">
                  <div className="grid size-11 place-items-center rounded-2xl border border-white/55 bg-white/55 shadow-[0_14px_40px_rgba(2,8,23,0.10)] backdrop-blur-[18px]">
                    <b.icon className="size-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm font-black tracking-tight text-foreground">
                      {b.title}
                    </div>
                    <div className="mt-2 text-sm font-medium leading-7 text-muted-foreground">
                      {b.description}
                    </div>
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
              <CardContent className="p-10">
                <div className="text-xs font-black uppercase tracking-[0.22em] text-primary">
                  Work philosophy
                </div>
                <div className="mt-5 text-2xl font-black tracking-tight text-foreground sm:text-3xl">
                  “{about.philosophy.quote}”
                </div>
              </CardContent>
            </Card>
          </Reveal>
          <Reveal delay={0.06} variant="blur">
            <Card className="h-full">
              <CardContent className="p-10">
                <div className="text-sm font-medium leading-7 text-muted-foreground">
                  {about.philosophy.explanation}
                </div>
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </section>

      <section className="mt-20">
        <Reveal variant="blur">
          <SectionHeading
            eyebrow="Fun Facts"
            title="Signals that reflect output and outcomes."
            description="Animated counters that reinforce consistency."
          />
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {about.funFacts.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.05} variant="blur">
              <Card className="h-full">
                <CardContent className="p-6">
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
    </div>
  );
}
