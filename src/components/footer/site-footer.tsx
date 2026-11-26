import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { site } from "@/data/site";
import { cn } from "@/lib/utils";

export function SiteFooter({ className }: { className?: string }) {
  return (
    <footer className={cn("mx-auto w-full max-w-6xl px-4 pb-10", className)}>
      <div className="rounded-[var(--radius)] border border-white/55 bg-white/60 p-6 shadow-[0_18px_60px_rgba(2,8,23,0.10)] backdrop-blur-[18px]">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div>
            <div className="text-base font-black tracking-tight text-foreground">
              {site.name}
            </div>
            <div className="mt-1 text-sm font-semibold text-muted-foreground">
              {site.title} · {site.location}
            </div>
            <div className="mt-2 text-xs font-medium text-muted-foreground">
              {site.education.degree} ({site.education.year}), {site.education.institution}
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <nav aria-label="Footer quick links" className="grid gap-2 text-sm font-semibold text-muted-foreground">
              <div className="text-xs font-bold uppercase tracking-widest text-foreground/80">
                Pages
              </div>
              <div className="grid grid-cols-2 gap-x-6 gap-y-2">
                {site.nav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group inline-flex items-center gap-1 rounded transition-colors hover:text-foreground"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="size-3 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                  </Link>
                ))}
                <Link
                  href="/privacy"
                  className="group inline-flex items-center gap-1 rounded transition-colors hover:text-foreground"
                >
                  <span>Privacy</span>
                  <ArrowUpRight className="size-3 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                </Link>
              </div>
            </nav>

            <div className="grid gap-2 text-sm font-semibold text-muted-foreground">
              <div className="text-xs font-bold uppercase tracking-widest text-foreground/80">
                Connect
              </div>
              <div className="grid grid-cols-2 gap-x-6 gap-y-2">
                {site.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.href.startsWith("http") ? "_blank" : undefined}
                    rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="group inline-flex items-center gap-1 rounded transition-colors hover:text-foreground"
                  >
                    <span>{s.label}</span>
                    <ArrowUpRight className="size-3 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-black/[0.06] pt-4 text-xs font-semibold text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <div>© {new Date().getFullYear()} {site.name}.</div>
          <div>{site.domain}</div>
        </div>
      </div>
    </footer>
  );
}
