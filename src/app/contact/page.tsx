import type { Metadata } from "next";
import { Camera, Link2, Mail, MessageCircle } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/typography/section-heading";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/copy-button";
import { contact } from "@/data/contact";
import { site } from "@/data/site";
import { seo } from "@/data/seo";
import { createPageMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-jsonld";

export const metadata: Metadata = createPageMetadata({
  title: seo.pages["/contact"].title,
  description: seo.pages["/contact"].description,
  canonicalPath: "/contact",
});

export default function ContactPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-24 pt-10">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ]}
      />
      <section className="relative overflow-hidden rounded-[44px] border border-white/55 bg-white/45 px-6 py-14 shadow-[0_26px_90px_rgba(2,8,23,0.10)] backdrop-blur-[18px] sm:px-10">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_25%,rgba(37,99,235,0.16),transparent_55%),radial-gradient(circle_at_80%_40%,rgba(96,165,250,0.18),transparent_55%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.72),rgba(255,255,255,0.40))]" />
        <div className="relative grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <Reveal variant="blur">
            <SectionHeading
              eyebrow="Contact"
              title={contact.hero.title}
              description={contact.hero.subtitle}
            />
          </Reveal>
          <Reveal delay={0.08} variant="blur">
            <div className="rounded-[var(--radius)] border border-white/55 bg-white/55 p-6 shadow-[0_18px_60px_rgba(2,8,23,0.10)] backdrop-blur-[18px]">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-black uppercase tracking-[0.22em] text-primary">
                    Availability
                  </div>
                  <div className="mt-2 text-lg font-black tracking-tight text-foreground">
                    {contact.availability.status}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="size-2 rounded-full bg-emerald-500" />
                  <span className="text-sm font-semibold text-muted-foreground">
                    Active
                  </span>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {contact.availability.options.map((o) => (
                  <Badge key={o} variant="glass">
                    {o}
                  </Badge>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mt-16">
        <div className="grid gap-4 lg:grid-cols-4">
          <Reveal variant="blur">
            <Card className="h-full transition-[transform,box-shadow] hover:-translate-y-1 hover:shadow-[0_26px_90px_rgba(2,8,23,0.14)]">
              <CardContent className="p-7">
                <div className="grid size-11 place-items-center rounded-2xl border border-white/55 bg-white/55 shadow-[0_14px_40px_rgba(2,8,23,0.10)] backdrop-blur-[18px]">
                  <Mail className="size-5 text-primary" />
                </div>
                <div className="mt-4 text-sm font-black tracking-tight text-foreground">
                  Email
                </div>
                <div className="mt-2 text-sm font-medium leading-7 text-muted-foreground">
                  {site.contact.email}
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  <Button asChild variant="secondary" size="sm">
                    <a
                      href={`mailto:${site.contact.email}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Open
                    </a>
                  </Button>
                  <CopyButton value={site.contact.email} />
                </div>
              </CardContent>
            </Card>
          </Reveal>

          <Reveal delay={0.05} variant="blur">
            <Card className="h-full transition-[transform,box-shadow] hover:-translate-y-1 hover:shadow-[0_26px_90px_rgba(2,8,23,0.14)]">
              <CardContent className="p-7">
                <div className="grid size-11 place-items-center rounded-2xl border border-white/55 bg-white/55 shadow-[0_14px_40px_rgba(2,8,23,0.10)] backdrop-blur-[18px]">
                  <Link2 className="size-5 text-primary" />
                </div>
                <div className="mt-4 text-sm font-black tracking-tight text-foreground">
                  LinkedIn
                </div>
                <div className="mt-2 text-sm font-medium leading-7 text-muted-foreground">
                  linkedin.com/in/lawchankarmali
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  <Button asChild variant="secondary" size="sm">
                    <a href={site.contact.linkedin} target="_blank" rel="noreferrer">
                      Open
                    </a>
                  </Button>
                  <CopyButton value={site.contact.linkedin} />
                </div>
              </CardContent>
            </Card>
          </Reveal>

          <Reveal delay={0.1} variant="blur">
            <Card className="h-full transition-[transform,box-shadow] hover:-translate-y-1 hover:shadow-[0_26px_90px_rgba(2,8,23,0.14)]">
              <CardContent className="p-7">
                <div className="grid size-11 place-items-center rounded-2xl border border-white/55 bg-white/55 shadow-[0_14px_40px_rgba(2,8,23,0.10)] backdrop-blur-[18px]">
                  <Camera className="size-5 text-primary" />
                </div>
                <div className="mt-4 text-sm font-black tracking-tight text-foreground">
                  Instagram
                </div>
                <div className="mt-2 text-sm font-medium leading-7 text-muted-foreground">
                  @lawchan_____01
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  <Button asChild variant="secondary" size="sm">
                    <a href={site.contact.instagram} target="_blank" rel="noreferrer">
                      Open
                    </a>
                  </Button>
                  <CopyButton value={site.contact.instagram} />
                </div>
              </CardContent>
            </Card>
          </Reveal>

          <Reveal delay={0.15} variant="blur">
            <Card className="h-full transition-[transform,box-shadow] hover:-translate-y-1 hover:shadow-[0_26px_90px_rgba(2,8,23,0.14)]">
              <CardContent className="p-7">
                <div className="grid size-11 place-items-center rounded-2xl border border-white/55 bg-white/55 shadow-[0_14px_40px_rgba(2,8,23,0.10)] backdrop-blur-[18px]">
                  <MessageCircle className="size-5 text-primary" />
                </div>
                <div className="mt-4 text-sm font-black tracking-tight text-foreground">
                  WhatsApp
                </div>
                <div className="mt-2 text-sm font-medium leading-7 text-muted-foreground">
                  +91 62012 70717
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  <Button asChild variant="secondary" size="sm">
                    <a href={site.contact.whatsapp} target="_blank" rel="noreferrer">
                      Open
                    </a>
                  </Button>
                  <CopyButton value="+916201270717" label="Copy number" />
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
                <SectionHeading
                  eyebrow="FAQ"
                  title="Quick answers"
                  description="Short, direct, and recruiter-friendly."
                />
                <div className="mt-8 grid gap-3">
                  <Accordion type="single" collapsible className="grid gap-3">
                    {contact.faq.map((f) => (
                      <AccordionItem key={f.q} value={f.q}>
                        <AccordionTrigger>{f.q}</AccordionTrigger>
                        <AccordionContent>{f.a}</AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              </CardContent>
            </Card>
          </Reveal>

          <Reveal delay={0.06} variant="blur">
            <Card className="h-full">
              <CardContent className="p-10">
                <div className="text-xs font-black uppercase tracking-[0.22em] text-primary">
                  Final CTA
                </div>
                <div className="mt-4 text-3xl font-black tracking-tight text-foreground">
                  Let’s build something meaningful together.
                </div>
                <div className="mt-4 text-sm font-medium leading-7 text-muted-foreground">
                  Download the resume or reach out on LinkedIn / WhatsApp — I’ll respond with next steps.
                </div>
                <div className="mt-8 flex flex-wrap gap-3">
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
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
