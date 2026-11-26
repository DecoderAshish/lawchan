"use client";

import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useMemo, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  portfolioCategories,
  type PortfolioCategory,
  type PortfolioItem,
} from "@/data/portfolio";
import { cn } from "@/lib/utils";

function gradientFor(id: string) {
  const gradients = [
    "from-blue-600/20 via-sky-400/12 to-transparent",
    "from-sky-500/18 via-blue-600/12 to-transparent",
    "from-blue-700/18 via-sky-500/12 to-transparent",
  ];
  const idx =
    Math.abs(Array.from(id).reduce((acc, c) => acc + c.charCodeAt(0), 0)) %
    gradients.length;
  return gradients[idx];
}

export function PortfolioGallery({ items }: { items: PortfolioItem[] }) {
  const [filter, setFilter] = useState<PortfolioCategory>("All");
  const [active, setActive] = useState<PortfolioItem | null>(null);
  const reduceMotion = useReducedMotion();

  const visible = useMemo(
    () => (filter === "All" ? items : items.filter((i) => i.category === filter)),
    [filter, items]
  );

  return (
    <div>
      <div role="group" aria-label="Filter deliverables by category" className="flex flex-wrap gap-2">
        {portfolioCategories.map((f) => {
          const isActive = f === filter;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={isActive}
              onClick={() => setFilter(f)}
              className={cn(
                "relative rounded-full px-4 py-2 text-xs font-semibold tracking-tight transition-colors",
                isActive
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {isActive ? (
                <motion.span
                  layoutId="portfolio-pill"
                  className="absolute inset-0 rounded-full border border-white/55 bg-white/80 shadow-[0_14px_40px_rgba(2,8,23,0.10)] backdrop-blur-[18px]"
                  transition={
                    reduceMotion
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 360, damping: 30 }
                  }
                />
              ) : null}
              <span className="relative">{f}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setActive(p)}
            className="group flex h-full flex-col overflow-hidden rounded-[var(--radius)] border border-white/55 bg-white/60 text-left shadow-[0_18px_60px_rgba(2,8,23,0.10)] backdrop-blur-[18px] transition-[transform,box-shadow] hover:-translate-y-1 hover:shadow-[0_26px_90px_rgba(2,8,23,0.14)]"
          >
            <div
              className={cn(
                "relative w-full border-b border-white/55 px-6 pb-5 pt-6",
                "bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.85),rgba(255,255,255,0.40))]"
              )}
            >
              <div
                className={cn(
                  "pointer-events-none absolute inset-0 bg-gradient-to-br",
                  gradientFor(p.id)
                )}
              />
              <div className="relative flex flex-wrap items-center justify-between gap-2">
                <Badge variant="glass">{p.category}</Badge>
                <span className="text-xs font-semibold text-muted-foreground">
                  {p.platforms.join(" · ")}
                </span>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <h2 className="text-base font-black tracking-tight text-foreground">
                    {p.title}
                  </h2>
                  <ArrowUpRight
                    className="mt-0.5 size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-1 text-xs font-semibold text-primary">
                  {p.roleContext}
                </div>
                <p className="mt-3 text-sm font-medium leading-7 text-muted-foreground">
                  {p.description}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {p.tools.map((t) => (
                  <Badge key={t} variant="soft">
                    {t}
                  </Badge>
                ))}
              </div>
            </div>
          </button>
        ))}
      </div>

      <Dialog
        open={!!active}
        onOpenChange={(o) => {
          if (!o) setActive(null);
        }}
      >
        <DialogContent className="overflow-hidden">
          {active ? (
            <div className="p-7 sm:p-10">
              <div className="text-xs font-black uppercase tracking-[0.22em] text-primary">
                {active.roleContext}
              </div>
              <DialogTitle className="mt-2 text-2xl font-black tracking-tight text-foreground">
                {active.title}
              </DialogTitle>
              <DialogDescription className="mt-2 text-sm font-medium leading-7 text-muted-foreground">
                {active.description}
              </DialogDescription>

              <div className="mt-5 flex flex-wrap gap-2">
                <Badge variant="glass">{active.category}</Badge>
                {active.platforms.map((pl) => (
                  <Badge key={pl} variant="glass">
                    {pl}
                  </Badge>
                ))}
                {active.tools.map((t) => (
                  <Badge key={t} variant="soft">
                    {t}
                  </Badge>
                ))}
              </div>

              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                <div className="rounded-[var(--radius)] border border-white/55 bg-white/60 p-6 shadow-[0_18px_60px_rgba(2,8,23,0.10)] backdrop-blur-[18px]">
                  <div className="text-xs font-black uppercase tracking-[0.22em] text-primary">
                    What the team needed
                  </div>
                  <div className="mt-3 text-sm font-medium leading-7 text-muted-foreground">
                    {active.teamNeed}
                  </div>
                </div>
                <div className="rounded-[var(--radius)] border border-white/55 bg-white/60 p-6 shadow-[0_18px_60px_rgba(2,8,23,0.10)] backdrop-blur-[18px]">
                  <div className="text-xs font-black uppercase tracking-[0.22em] text-primary">
                    Deliverables
                  </div>
                  <ul className="mt-3 grid gap-2 text-sm font-medium leading-7 text-muted-foreground">
                    {active.deliverables.map((d) => (
                      <li key={d}>• {d}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 flex justify-end">
                <Button asChild withArrow size="sm">
                  <Link href={active.caseStudyHref}>{active.caseStudyLabel}</Link>
                </Button>
              </div>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}
