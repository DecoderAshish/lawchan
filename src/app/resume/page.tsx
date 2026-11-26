import type { Metadata } from "next";
import { Download, ExternalLink } from "lucide-react";
import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { SkillsGrid } from "@/components/sections/skills-grid";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-jsonld";
import { SectionHeading } from "@/components/typography/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { experience } from "@/data/experience";
import { resume } from "@/data/resume";
import { seo } from "@/data/seo";
import { site } from "@/data/site";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: seo.pages["/resume"].title,
  description: seo.pages["/resume"].description,
  canonicalPath: "/resume",
});

export default function ResumePage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-24 pt-10">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Résumé", path: "/resume" },
        ]}
      />

      <section className="relative overflow-hidden rounded-[44px] border border-white/55 bg-white/50 px-6 py-14 shadow-[0_26px_90px_rgba(2,8,23,0.10)] backdrop-blur-[18px] sm:px-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(37,99,235,0.16),transparent_55%),radial-gradient(circle_at_75%_35%,rgba(96,165,250,0.18),transparent_55%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.72),rgba(255,255,255,0.40))]"
        />
        <div className="relative grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <div>
            <SectionHeading
              as="h1"
              eyebrow="Résumé"
              title="Lawchan Prakash Karmali"
              description="Social Media Manager · Ranchi, Jharkhand, India"
            />
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <Badge variant="glass">PDF file: {resume.pdfLastUpdated}</Badge>
              <Badge variant="glass">Web summary: {resume.profileUpdated}</Badge>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Button asChild>
              <a
                href="/resume.pdf"
                download="Lawchan_Prakash_Karmali_Resume.pdf"
              >
                Download PDF <Download aria-hidden="true" />
              </a>
            </Button>
            <Button asChild variant="secondary">
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                Open PDF <ExternalLink aria-hidden="true" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      <section className="mt-16 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="grid gap-4">
          <Reveal variant="blur">
            <Card>
              <CardContent className="p-7">
                <div className="text-xs font-black uppercase tracking-[0.22em] text-primary">
                  Summary
                </div>
                <p className="mt-3 text-sm font-medium leading-7 text-muted-foreground">
                  {resume.summary}
                </p>
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-foreground">
                  <a
                    href={`mailto:${site.contact.email}`}
                    className="underline underline-offset-4 hover:text-primary"
                  >
                    {site.contact.email}
                  </a>
                  <a
                    href={site.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 hover:text-primary"
                  >
                    LinkedIn Profile
                  </a>
                  <span>{site.contact.phoneDisplay}</span>
                </div>
              </CardContent>
            </Card>
          </Reveal>

          <Reveal delay={0.04} variant="blur">
            <Card>
              <CardContent className="p-7">
                <div className="text-xs font-black uppercase tracking-[0.22em] text-primary">
                  Work History
                </div>
                <div className="mt-5 grid gap-6">
                  {experience.map((job) => (
                    <div
                      key={job.company}
                      className="border-b border-black/[0.06] pb-5 last:border-b-0 last:pb-0"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h2 className="text-base font-black tracking-tight text-foreground">
                          {job.company} — {job.role}
                        </h2>
                        <span className="text-xs font-bold text-primary">
                          {job.duration}
                        </span>
                      </div>
                      <div className="mt-1 text-xs font-semibold text-muted-foreground">
                        {job.location}
                      </div>
                      <ul className="mt-3 grid gap-1.5 text-sm font-medium leading-6 text-muted-foreground">
                        {job.responsibilities.map((r) => (
                          <li key={r}>• {r}</li>
                        ))}
                        {job.outcomes.map((o) => (
                          <li key={o} className="text-foreground/90">
                            • {o}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </Reveal>

          <Reveal delay={0.08} variant="blur">
            <Card>
              <CardContent className="p-7">
                <div className="text-xs font-black uppercase tracking-[0.22em] text-primary">
                  Education & Languages
                </div>
                <h2 className="mt-3 text-base font-black tracking-tight text-foreground">
                  {site.education.degree} ({site.education.year})
                </h2>
                <p className="mt-1 text-sm font-semibold text-muted-foreground">
                  {site.education.institution}, {site.education.location}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {site.languages.map((lang) => (
                    <Badge key={lang.name} variant="glass">
                      {lang.name}: {lang.level}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </Reveal>
        </div>

        <div className="grid content-start gap-4">
          <Reveal variant="blur">
            <Card className="overflow-hidden">
              <CardContent className="p-0">
                <div className="flex items-center justify-between border-b border-white/55 bg-white/60 px-6 py-4 backdrop-blur-[18px]">
                  <div>
                    <h2 className="text-sm font-black tracking-tight text-foreground">
                      Résumé PDF Preview
                    </h2>
                    <div className="mt-0.5 text-xs font-medium text-muted-foreground">
                      Uploaded file ({resume.pdfLastUpdated})
                    </div>
                  </div>
                  <Link
                    href="/contact"
                    className="text-xs font-semibold text-primary hover:underline"
                  >
                    Contact Lawchan
                  </Link>
                </div>
                <div className="relative aspect-[3/4] w-full bg-white/40">
                  <iframe
                    title="Lawchan Prakash Karmali Résumé PDF"
                    src="/resume.pdf"
                    loading="lazy"
                    className="absolute inset-0 h-full w-full"
                  />
                </div>
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </section>

      <section className="mt-16">
        <Reveal variant="blur">
          <SectionHeading
            eyebrow="Skills by Category"
            title="Tools & platforms"
            description={resume.toolReadinessNote}
          />
        </Reveal>
        <div className="mt-8">
          <SkillsGrid />
        </div>
      </section>
    </div>
  );
}
