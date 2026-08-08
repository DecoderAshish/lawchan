"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, ArrowUpRight } from "lucide-react";
import { useMemo, useState } from "react";

import { site } from "@/data/site";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export function Navbar() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    const goingDown = latest > previous;
    const shouldHide = goingDown && latest > 120;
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
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-4 z-50 mx-auto w-full max-w-6xl px-4"
    >
      <motion.div
        initial={false}
        animate={scrolled ? { scale: 0.98 } : { scale: 1 }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "relative flex items-center justify-between rounded-full border px-4 shadow-[0_18px_60px_rgba(2,8,23,0.10)] backdrop-blur-[18px] transition-[background-color,border-color] will-change-transform",
          scrolled
            ? "h-14 bg-white/75 border-white/60"
            : "h-16 bg-white/60 border-white/55"
        )}
      >
        <Link href="/" className="group inline-flex items-center gap-2">
          <motion.span
            initial={false}
            animate={scrolled ? { scale: 0.92 } : { scale: 1 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative grid size-9 place-items-center rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(37,99,235,0.18),rgba(37,99,235,0.05),transparent_70%)]"
          >
            <span className="size-6 rounded-full bg-white/60 backdrop-blur-[18px] shadow-[0_14px_30px_rgba(2,8,23,0.10)]" />
          </motion.span>
          <motion.span
            initial={false}
            animate={scrolled ? { scale: 0.96 } : { scale: 1 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="text-sm font-black tracking-tight text-foreground"
          >
            Lawchan
          </motion.span>
          <span className="text-sm font-semibold tracking-tight text-muted-foreground hidden sm:inline">
            Social Media Manager
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          <div className="relative flex items-center rounded-full bg-black/[0.02] p-1">
            {site.nav.slice(0, 6).map((item) => {
              const active = item.href === activeHref;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative px-4 py-2 text-sm font-semibold tracking-tight transition-colors",
                    active ? "text-foreground" : "text-muted-foreground"
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-white/70 shadow-[0_12px_30px_rgba(2,8,23,0.10)] backdrop-blur-[18px]"
                      transition={{
                        type: "spring",
                        stiffness: 360,
                        damping: 30,
                      }}
                    />
                  ) : null}
                  <span className="relative">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </nav>

        <div className="hidden lg:flex items-center gap-2">
          <Button asChild variant="secondary" size="sm">
            <Link href="/contact">
              Contact <ArrowUpRight />
            </Link>
          </Button>
          <Button asChild size="sm">
            <Link href="/resume">Resume</Link>
          </Button>
        </div>

        <div className="lg:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                size="icon"
                variant={scrolled ? "glass" : "secondary"}
                aria-label="Open navigation"
              >
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent>
              <SheetTitle className="text-base font-black tracking-tight">
                {site.name}
              </SheetTitle>
              <motion.div
                initial={false}
                animate={open ? "open" : "closed"}
                variants={{
                  open: { transition: { staggerChildren: 0.08, delayChildren: 0.06 } },
                  closed: { transition: { staggerChildren: 0.02, staggerDirection: -1 } },
                }}
                className="mt-5 grid gap-2"
              >
                {site.nav.map((item) => (
                  <motion.div
                    key={item.href}
                    variants={{
                      open: { opacity: 1, y: 0, filter: "blur(0px)" },
                      closed: { opacity: 0, y: 8, filter: "blur(8px)" },
                    }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Link
                      href={item.href}
                      className={cn(
                        "flex items-center justify-between rounded-2xl border border-white/50 bg-white/55 px-4 py-3 text-sm font-semibold tracking-tight shadow-[0_14px_40px_rgba(2,8,23,0.10)] backdrop-blur-[18px] transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-[0_24px_60px_rgba(2,8,23,0.14)]",
                        item.href === activeHref
                          ? "text-foreground"
                          : "text-muted-foreground"
                      )}
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="size-4" />
                    </Link>
                  </motion.div>
                ))}

                <motion.div
                  variants={{
                    open: { opacity: 1, y: 0, filter: "blur(0px)" },
                    closed: { opacity: 0, y: 8, filter: "blur(8px)" },
                  }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-2 grid gap-2"
                >
                  <div className="grid grid-cols-2 gap-2">
                    {site.socials.slice(0, 4).map((s) => (
                      <a
                        key={s.label}
                        href={s.href}
                        target={s.href.startsWith("http") ? "_blank" : undefined}
                        rel={s.href.startsWith("http") ? "noreferrer" : undefined}
                        className="flex items-center justify-between rounded-2xl border border-white/50 bg-white/45 px-4 py-3 text-sm font-semibold tracking-tight text-muted-foreground shadow-[0_14px_40px_rgba(2,8,23,0.10)] backdrop-blur-[18px]"
                      >
                        <span>{s.label}</span>
                        <ArrowUpRight className="size-4" />
                      </a>
                    ))}
                  </div>
                  <Button asChild variant="cta" withArrow>
                    <Link href="/resume">Resume</Link>
                  </Button>
                </motion.div>
              </motion.div>
            </SheetContent>
          </Sheet>
        </div>
      </motion.div>
    </motion.header>
  );
}
