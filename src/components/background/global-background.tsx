"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useEffect } from "react";

export function GlobalBackground() {
  const reduceMotion = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 120, damping: 18, mass: 0.4 });
  const y = useSpring(my, { stiffness: 120, damping: 18, mass: 0.4 });

  useEffect(() => {
    if (reduceMotion) return;
    function onMove(e: MouseEvent) {
      const dx = (e.clientX / window.innerWidth - 0.5) * 18;
      const dy = (e.clientY / window.innerHeight - 0.5) * 18;
      mx.set(dx);
      my.set(dy);
    }

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my, reduceMotion]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(96,165,250,0.22),transparent_55%),radial-gradient(circle_at_70%_30%,rgba(37,99,235,0.16),transparent_55%),radial-gradient(circle_at_60%_80%,rgba(96,165,250,0.16),transparent_60%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.65),rgba(248,250,252,0.92))]" />

      <motion.div
        style={reduceMotion ? undefined : { x, y }}
        className="absolute -left-24 top-24 size-[420px] rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(37,99,235,0.22),rgba(37,99,235,0.06),transparent_70%)] blur-2xl"
      />
      <motion.div
        style={reduceMotion ? undefined : { x, y }}
        className="absolute right-[-140px] top-[-40px] size-[520px] rounded-full bg-[radial-gradient(circle_at_50%_40%,rgba(96,165,250,0.22),rgba(96,165,250,0.06),transparent_70%)] blur-2xl"
      />
      <motion.div
        style={reduceMotion ? undefined : { x, y }}
        className="absolute bottom-[-220px] left-1/3 size-[560px] rounded-full bg-[radial-gradient(circle_at_40%_40%,rgba(37,99,235,0.18),rgba(37,99,235,0.05),transparent_70%)] blur-2xl"
      />
    </div>
  );
}
