import type { Metadata } from "next";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/typography/section-heading";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { services } from "@/data/services";
import { seo } from "@/data/seo";
import { createPageMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-jsonld";

export const metadata: Metadata = createPageMetadata({
  title: seo.pages["/services"].title,
  description: seo.pages["/services"].description,
  canonicalPath: "/services",
});

export default function ServicesPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-24 pt-10">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ]}
      />
      <section className="relative overflow-hidden rounded-[44px] border border-white/55 bg-white/45 px-6 py-14 shadow-[0_26px_90px_rgba(2,8,23,0.10)] backdrop-blur-[18px] sm:px-10">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_25%,rgba(37,99,235,0.16),transparent_55%),radial-gradient(circle_at_80%_40%,rgba(96,165,250,0.18),transparent_55%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.72),rgba(255,255,255,0.40))]" />
        <div className="relative">
          <Reveal variant="blur">
            <SectionHeading
              eyebrow="Services"
              title={services.hero.title}
              description={services.hero.subtitle}
            />
          </Reveal>
        </div>
      </section>

      <section className="mt-16">
        <Reveal variant="blur">
          <SectionHeading
            eyebrow="What I do"
            title="A system, not a menu."
            description="Everything is designed to make output consistent and outcomes measurable."
          />
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.bento.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.03} variant="blur">
              <Card className="h-full transition-[transform,box-shadow] hover:-translate-y-1 hover:shadow-[0_26px_90px_rgba(2,8,23,0.14)]">
                <CardContent className="flex h-full flex-col gap-5 p-7">
                  <div className="flex items-start gap-4">
                    <div className="grid size-11 place-items-center rounded-2xl border border-white/55 bg-white/55 shadow-[0_14px_40px_rgba(2,8,23,0.10)] backdrop-blur-[18px]">
                      <s.icon className="size-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-sm font-black tracking-tight text-foreground">
                        {s.title}
                      </div>
                      <div className="mt-2 text-sm font-medium leading-7 text-muted-foreground">
                        {s.description}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {s.deliverables.map((d) => (
                      <Badge key={d} variant="glass">
                        {d}
                      </Badge>
                    ))}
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
            eyebrow="Process"
            title="How work moves from idea to growth."
            description="A simple pipeline that keeps creative fast and measurable."
          />
        </Reveal>

        <div className="mt-10 overflow-hidden rounded-[var(--radius)] border border-white/55 bg-white/55 shadow-[0_18px_60px_rgba(2,8,23,0.10)] backdrop-blur-[18px]">
          <div className="grid gap-0 sm:grid-cols-2 lg:grid-cols-6">
            {services.process.map((p, i) => (
              <div
                key={p.title}
                className="border-b border-white/55 p-6 sm:border-b-0 sm:border-r sm:last:border-r-0"
              >
                <div className="text-xs font-black uppercase tracking-[0.22em] text-primary">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div className="mt-3 text-sm font-black tracking-tight text-foreground">
                  {p.title}
                </div>
                <div className="mt-2 text-sm font-medium leading-7 text-muted-foreground">
                  {p.description}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-20">
        <Reveal variant="blur">
          <SectionHeading
            eyebrow="Why work with me"
            title="Professional, creative, and consistent."
            description="The work feels premium because the process is clean."
          />
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.why.map((w, i) => (
            <Reveal key={w.title} delay={i * 0.03} variant="blur">
              <Card className="h-full">
                <CardContent className="p-7">
                  <div className="text-sm font-black tracking-tight text-foreground">
                    {w.title}
                  </div>
                  <div className="mt-3 text-sm font-medium leading-7 text-muted-foreground">
                    {w.description}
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
