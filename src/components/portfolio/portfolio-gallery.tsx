"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { cn } from "@/lib/utils";
import type { PortfolioItem } from "@/data/portfolio";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";

const filters = [
  "All",
  "Reels",
  "Graphics",
  "Campaigns",
  "Analytics",
  "Videos",
] as const;

type Filter = (typeof filters)[number];

function matchesFilter(item: PortfolioItem, filter: Filter) {
  if (filter === "All") return true;
  if (filter === "Videos") return item.category === "Video Editing" || item.category === "YouTube" || item.category === "Shorts";
  return item.category === filter;
}

function gradientFor(id: string) {
  const gradients = [
    "from-blue-600/25 via-sky-400/15 to-transparent",
    "from-sky-500/22 via-blue-600/14 to-transparent",
    "from-blue-700/20 via-sky-500/14 to-transparent",
  ];
  const idx = Math.abs(
    Array.from(id).reduce((acc, c) => acc + c.charCodeAt(0), 0)
  ) % gradients.length;
  return gradients[idx];
}

export function PortfolioGallery({ items }: { items: PortfolioItem[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const [active, setActive] = useState<PortfolioItem | null>(null);

  const visible = useMemo(
    () => items.filter((i) => matchesFilter(i, filter)),
    [filter, items]
  );

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {filters.map((f) => {
          const isActive = f === filter;
          return (
            <button
              key={f}
              type="button"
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
                  className="absolute inset-0 rounded-full border border-white/55 bg-white/70 shadow-[0_14px_40px_rgba(2,8,23,0.10)] backdrop-blur-[18px]"
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                />
              ) : null}
              <span className="relative">{f}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3">
        {visible.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setActive(p)}
            className="mb-4 block w-full break-inside-avoid text-left"
          >
            <div className="group overflow-hidden rounded-[var(--radius)] border border-white/55 bg-white/55 shadow-[0_18px_60px_rgba(2,8,23,0.10)] backdrop-blur-[18px] transition-[transform,box-shadow] hover:-translate-y-1 hover:shadow-[0_26px_90px_rgba(2,8,23,0.14)]">
              <div
                className={cn(
                  "relative aspect-[16/10] w-full overflow-hidden",
                  "bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.8),rgba(255,255,255,0.35))]"
                )}
              >
                <div
                  className={cn(
                    "absolute inset-0 bg-gradient-to-br",
                    gradientFor(p.id)
                  )}
                />
                <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent,rgba(255,255,255,0.75))]" />
                <div className="absolute left-4 top-4">
                  <Badge variant="glass">{p.category}</Badge>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="text-sm font-black tracking-tight text-foreground">
                    {p.title}
                  </div>
                  <ArrowUpRight className="mt-0.5 size-4 text-muted-foreground transition-colors group-hover:text-foreground" />
                </div>
                <div className="mt-2 text-sm font-medium leading-7 text-muted-foreground">
                  {p.description}
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <Badge key={t} variant="soft">
                      {t}
                    </Badge>
                  ))}
                </div>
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
              <DialogTitle className="text-2xl font-black tracking-tight text-foreground">
                {active.title}
              </DialogTitle>
              <DialogDescription className="mt-2 text-sm font-medium leading-7 text-muted-foreground">
                {active.description}
              </DialogDescription>

              <div className="mt-6 flex flex-wrap gap-2">
                <Badge variant="glass">{active.category}</Badge>
                {active.tools.map((t) => (
                  <Badge key={t} variant="soft">
                    {t}
                  </Badge>
                ))}
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-[var(--radius)] border border-white/55 bg-white/55 p-6 shadow-[0_18px_60px_rgba(2,8,23,0.10)] backdrop-blur-[18px]">
                  <div className="text-xs font-black uppercase tracking-[0.22em] text-primary">
                    Objective
                  </div>
                  <div className="mt-3 text-sm font-medium leading-7 text-muted-foreground">
                    {active.objective}
                  </div>
                </div>
                <div className="rounded-[var(--radius)] border border-white/55 bg-white/55 p-6 shadow-[0_18px_60px_rgba(2,8,23,0.10)] backdrop-blur-[18px]">
                  <div className="text-xs font-black uppercase tracking-[0.22em] text-primary">
                    Results
                  </div>
                  <div className="mt-3 grid gap-2 text-sm font-medium leading-7 text-muted-foreground">
                    {active.results.map((r) => (
                      <div key={r}>• {r}</div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}
