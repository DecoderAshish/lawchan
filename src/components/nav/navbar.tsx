"use client";

import { ArrowUpRight, Menu } from "lucide-react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const reduceMotion = useReducedMotion();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    const goingDown = latest > previous;
    const shouldHide = !reduceMotion && goingDown && latest > 120;
    setHidden(shouldHide);
    setScrolled(latest > 24);
  });

  const activeHref = useMemo(() => {
    const exact = site.nav.find((n) => n.href === pathname)?.href;
    if (exact) return exact;
    const match = site.nav
      .filter((n) => n.href !== "/")
      .find((n) => pathname.startsWith(n.href))?.href;
    return match ?? "/";
  }, [pathname]);

  return (
    <motion.header
      initial={false}
      animate={hidden ? { y: -92, opacity: 0 } : { y: 0, opacity: 1 }}
      transition={{ duration: reduceMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-4 z-50 mx-auto w-full max-w-6xl px-4"
    >
      <motion.div
        initial={false}
        animate={scrolled && !reduceMotion ? { scale: 0.98 } : { scale: 1 }}
        transition={{ duration: reduceMotion ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "relative flex items-center justify-between rounded-full border px-4 shadow-[0_18px_60px_rgba(2,8,23,0.10)] backdrop-blur-[18px] transition-[background-color,border-color] will-change-transform",
          scrolled
            ? "h-14 bg-white/80 border-white/60"
            : "h-16 bg-white/65 border-white/55"
        )}
      >
        <Link href="/" className="group inline-flex items-center gap-2 rounded-full">
          <motion.span
            initial={false}
            animate={scrolled && !reduceMotion ? { scale: 0.92 } : { scale: 1 }}
            transition={{ duration: reduceMotion ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
            className="relative grid size-9 place-items-center rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(37,99,235,0.18),rgba(37,99,235,0.05),transparent_70%)]"
          >
            <span className="size-6 rounded-full bg-white/70 backdrop-blur-[18px] shadow-[0_14px_30px_rgba(2,8,23,0.10)]" />
          </motion.span>
          <span className="text-sm font-black tracking-tight text-foreground">
            Lawchan
          </span>
          <span className="hidden text-sm font-semibold tracking-tight text-muted-foreground sm:inline">
            Social Media Manager
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          <div className="relative flex items-center rounded-full bg-black/[0.03] p-1">
            {site.nav.slice(0, 6).map((item) => {
              const active = item.href === activeHref;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative rounded-full px-4 py-2 text-sm font-semibold tracking-tight transition-colors",
                    active
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-white/80 shadow-[0_12px_30px_rgba(2,8,23,0.10)] backdrop-blur-[18px]"
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 360, damping: 30 }
                      }
                    />
                  ) : null}
                  <span className="relative">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Button asChild variant="secondary" size="sm">
            <Link href="/contact">
              Contact <ArrowUpRight aria-hidden="true" />
            </Link>
          </Button>
          <Button asChild size="sm">
            <Link href="/resume">Résumé</Link>
          </Button>
        </div>

        <div className="lg:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                size="icon"
                variant={scrolled ? "glass" : "secondary"}
                aria-label="Open navigation menu"
                aria-expanded={open}
              >
                <Menu aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent>
              <SheetTitle className="text-base font-black tracking-tight">
                {site.name}
              </SheetTitle>
              <nav aria-label="Mobile navigation" className="mt-5 grid gap-2">
                {site.nav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={item.href === activeHref ? "page" : undefined}
                    className={cn(
                      "flex items-center justify-between rounded-2xl border border-white/50 bg-white/65 px-4 py-3 text-sm font-semibold tracking-tight shadow-[0_14px_40px_rgba(2,8,23,0.10)] backdrop-blur-[18px] transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-[0_24px_60px_rgba(2,8,23,0.14)]",
                      item.href === activeHref
                        ? "text-foreground"
                        : "text-muted-foreground"
                    )}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </Link>
                ))}

                <div className="mt-2 grid grid-cols-2 gap-2">
                  {site.socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target={s.href.startsWith("http") ? "_blank" : undefined}
                      rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between rounded-2xl border border-white/50 bg-white/55 px-4 py-3 text-sm font-semibold tracking-tight text-muted-foreground shadow-[0_14px_40px_rgba(2,8,23,0.10)] backdrop-blur-[18px] hover:text-foreground"
                    >
                      <span>{s.label}</span>
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                  ))}
                </div>

                <Button asChild variant="cta" withArrow className="mt-1">
                  <Link href="/resume" onClick={() => setOpen(false)}>
                    View Résumé
                  </Link>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </motion.div>
    </motion.header>
  );
}
