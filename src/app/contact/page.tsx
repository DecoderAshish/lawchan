import type { Metadata } from "next";
import { Camera, Link2, Mail, MessageCircle } from "lucide-react";
import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-jsonld";
import { SectionHeading } from "@/components/typography/section-heading";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CopyButton } from "@/components/ui/copy-button";
import { contact } from "@/data/contact";
import { seo } from "@/data/seo";
import { site } from "@/data/site";
import { createPageMetadata } from "@/lib/seo";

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

      <section className="relative overflow-hidden rounded-[44px] border border-white/55 bg-white/50 px-6 py-14 shadow-[0_26px_90px_rgba(2,8,23,0.10)] backdrop-blur-[18px] sm:px-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_25%,rgba(37,99,235,0.16),transparent_55%),radial-gradient(circle_at_80%_40%,rgba(96,165,250,0.18),transparent_55%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.72),rgba(255,255,255,0.40))]"
        />
        <div className="relative grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <SectionHeading
            as="h1"
            eyebrow={contact.hero.eyebrow}
            title={contact.hero.title}
            description={contact.hero.subtitle}
          />
          <div className="rounded-[var(--radius)] border border-white/55 bg-white/60 p-6 shadow-[0_18px_60px_rgba(2,8,23,0.10)] backdrop-blur-[18px]">
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="text-xs font-black uppercase tracking-[0.22em] text-primary">
                  Availability
                </div>
                <div className="mt-2 text-lg font-black tracking-tight text-foreground">
                  {contact.availability.status}
                </div>
                <div className="mt-1 text-xs font-semibold text-muted-foreground">
                  {contact.availability.location}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-emerald-600" aria-hidden="true" />
                <span className="text-sm font-semibold text-foreground">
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
        </div>
      </section>

      <section className="mt-16">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Reveal variant="blur">
            <Card className="h-full transition-[transform,box-shadow] hover:-translate-y-1 hover:shadow-[0_26px_90px_rgba(2,8,23,0.14)]">
              <CardContent className="p-7">
                <div className="grid size-11 place-items-center rounded-2xl border border-white/55 bg-white/65 shadow-[0_14px_40px_rgba(2,8,23,0.10)] backdrop-blur-[18px]">
                  <Mail className="size-5 text-primary" aria-hidden="true" />
                </div>
                <h2 className="mt-4 text-sm font-black tracking-tight text-foreground">
                  Email
                </h2>
                <div className="mt-2 break-all text-sm font-medium leading-7 text-muted-foreground">
                  {site.contact.email}
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  <Button asChild variant="secondary" size="sm">
                    <a href={`mailto:${site.contact.email}`}>Open</a>
                  </Button>
                  <CopyButton value={site.contact.email} label="Copy email" />
                </div>
              </CardContent>
            </Card>
          </Reveal>

          <Reveal delay={0.05} variant="blur">
            <Card className="h-full transition-[transform,box-shadow] hover:-translate-y-1 hover:shadow-[0_26px_90px_rgba(2,8,23,0.14)]">
              <CardContent className="p-7">
                <div className="grid size-11 place-items-center rounded-2xl border border-white/55 bg-white/65 shadow-[0_14px_40px_rgba(2,8,23,0.10)] backdrop-blur-[18px]">
                  <Link2 className="size-5 text-primary" aria-hidden="true" />
                </div>
                <h2 className="mt-4 text-sm font-black tracking-tight text-foreground">
                  LinkedIn
                </h2>
                <div className="mt-2 text-sm font-medium leading-7 text-muted-foreground">
                  linkedin.com/in/lawchankarmali
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  <Button asChild variant="secondary" size="sm">
                    <a
                      href={site.contact.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Open
                    </a>
                  </Button>
                  <CopyButton value={site.contact.linkedin} label="Copy URL" />
                </div>
              </CardContent>
            </Card>
          </Reveal>

          <Reveal delay={0.1} variant="blur">
            <Card className="h-full transition-[transform,box-shadow] hover:-translate-y-1 hover:shadow-[0_26px_90px_rgba(2,8,23,0.14)]">
              <CardContent className="p-7">
                <div className="grid size-11 place-items-center rounded-2xl border border-white/55 bg-white/65 shadow-[0_14px_40px_rgba(2,8,23,0.10)] backdrop-blur-[18px]">
                  <Camera className="size-5 text-primary" aria-hidden="true" />
                </div>
                <h2 className="mt-4 text-sm font-black tracking-tight text-foreground">
                  Instagram
                </h2>
                <div className="mt-2 text-sm font-medium leading-7 text-muted-foreground">
                  @lawchan_____01
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  <Button asChild variant="secondary" size="sm">
                    <a
                      href={site.contact.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Open
                    </a>
                  </Button>
                  <CopyButton value={site.contact.instagram} label="Copy URL" />
                </div>
              </CardContent>
            </Card>
          </Reveal>

          <Reveal delay={0.15} variant="blur">
            <Card className="h-full transition-[transform,box-shadow] hover:-translate-y-1 hover:shadow-[0_26px_90px_rgba(2,8,23,0.14)]">
              <CardContent className="p-7">
                <div className="grid size-11 place-items-center rounded-2xl border border-white/55 bg-white/65 shadow-[0_14px_40px_rgba(2,8,23,0.10)] backdrop-blur-[18px]">
                  <MessageCircle className="size-5 text-primary" aria-hidden="true" />
                </div>
                <h2 className="mt-4 text-sm font-black tracking-tight text-foreground">
                  WhatsApp
                </h2>
                <div className="mt-2 text-sm font-medium leading-7 text-muted-foreground">
                  {site.contact.phoneDisplay}
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  <Button asChild variant="secondary" size="sm">
                    <a
                      href={site.contact.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Open
                    </a>
                  </Button>
                  <CopyButton value={site.contact.phoneRaw} label="Copy number" />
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
                  title="Recruiter questions"
                  description="Role focus, location, and tools at a glance."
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
              <CardContent className="p-8 sm:p-10">
                <div className="text-xs font-black uppercase tracking-[0.22em] text-primary">
                  Résumé & Links
                </div>
                <h2 className="mt-4 text-2xl font-black tracking-tight text-foreground sm:text-3xl">
                  Ready to review my work?
                </h2>
                <p className="mt-4 text-sm font-medium leading-7 text-muted-foreground">
                  View my résumé, browse case studies, or message me on LinkedIn
                  and WhatsApp with your role details.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button asChild withArrow>
                    <Link href="/resume">View Résumé</Link>
                  </Button>
                  <Button asChild variant="secondary">
                    <Link href="/case-studies">Case Studies</Link>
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
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
