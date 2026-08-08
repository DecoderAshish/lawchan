"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function Loading() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 items-center justify-center px-4 py-24">
      <div className="relative w-full max-w-xl overflow-hidden rounded-[44px] border border-white/55 bg-white/55 p-10 shadow-[0_26px_90px_rgba(2,8,23,0.12)] backdrop-blur-[18px] sm:p-14">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(37,99,235,0.16),transparent_55%),radial-gradient(circle_at_75%_35%,rgba(96,165,250,0.18),transparent_55%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[url('/noise.svg')] opacity-[0.14] mix-blend-overlay" />

        <div className="relative">
          <div className="text-xs font-black uppercase tracking-[0.22em] text-primary">
            Loading
          </div>
          <div className="mt-4 text-3xl font-black tracking-tight text-foreground sm:text-4xl">
            Crafting the next section…
          </div>
          <div className="mt-4 text-sm font-medium leading-7 text-muted-foreground">
            Smooth transitions, no flashes.
          </div>

          <motion.div
            aria-hidden
            className="mt-10 h-2 w-full overflow-hidden rounded-full bg-black/[0.06]"
          >
            <motion.div
              className="h-full w-1/3 rounded-full bg-[linear-gradient(90deg,#2563EB,#60A5FA)]"
              animate={reduceMotion ? undefined : { x: ["-40%", "280%"] }}
              transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
