import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { site } from "@/data/site";
import { cn } from "@/lib/utils";

export function SiteFooter({ className }: { className?: string }) {
  return (
    <footer className={cn("mx-auto w-full max-w-6xl px-4 pb-10", className)}>
      <div className="rounded-[var(--radius)] border border-white/55 bg-white/55 p-6 shadow-[0_18px_60px_rgba(2,8,23,0.10)] backdrop-blur-[18px]">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div>
            <div className="text-base font-black tracking-tight text-foreground">
              {site.name}
            </div>
            <div className="mt-1 text-sm font-semibold text-muted-foreground">
              {site.title} · Content Strategist · Video Editor · Digital
              Marketing
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="grid gap-2 text-sm font-semibold text-muted-foreground">
              <div className="text-xs font-bold uppercase tracking-widest text-foreground/70">
                Quick Links
              </div>
              <div className="grid grid-cols-2 gap-x-6 gap-y-2">
                {site.nav.slice(0, 6).map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group inline-flex items-center gap-1 transition-colors hover:text-foreground"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="size-3 opacity-0 transition-opacity group-hover:opacity-100" />
                  </Link>
                ))}
                <Link
                  href="/privacy"
                  className="group inline-flex items-center gap-1 transition-colors hover:text-foreground"
                >
                  <span>Privacy</span>
                  <ArrowUpRight className="size-3 opacity-0 transition-opacity group-hover:opacity-100" />
                </Link>
              </div>
            </div>

            <div className="grid gap-2 text-sm font-semibold text-muted-foreground">
              <div className="text-xs font-bold uppercase tracking-widest text-foreground/70">
                Social
              </div>
              <div className="grid grid-cols-2 gap-x-6 gap-y-2">
                {site.socials.slice(0, 4).map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target={
                      s.href.startsWith("http") || s.href.startsWith("mailto:")
                        ? "_blank"
                        : undefined
                    }
                    rel={
                      s.href.startsWith("http") || s.href.startsWith("mailto:")
                        ? "noreferrer"
                        : undefined
                    }
                    className="group inline-flex items-center gap-1 transition-colors hover:text-foreground"
                  >
                    <span>{s.label}</span>
                    <ArrowUpRight className="size-3 opacity-0 transition-opacity group-hover:opacity-100" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-white/60 pt-4 text-xs font-semibold text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <div>© {new Date().getFullYear()} {site.name}. All rights reserved.</div>
          <div className="flex items-center gap-2">
            <span>Next.js · Tailwind · Framer Motion · shadcn/ui · Vercel</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
