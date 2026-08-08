"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useEffect } from "react";

export function MouseGlow() {
  const reduceMotion = useReducedMotion();
  const x0 = useMotionValue(-999);
  const y0 = useMotionValue(-999);
  const x = useSpring(x0, { stiffness: 140, damping: 24, mass: 0.35 });
  const y = useSpring(y0, { stiffness: 140, damping: 24, mass: 0.35 });

  useEffect(() => {
    if (reduceMotion) return;
    const onMove = (e: MouseEvent) => {
      x0.set(e.clientX);
      y0.set(e.clientY);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [reduceMotion, x0, y0]);

  if (reduceMotion) return null;

  return (
    <motion.div
      aria-hidden
      style={{ x, y }}
      className="pointer-events-none fixed left-0 top-0 z-[1] hidden h-0 w-0 lg:block"
    >
      <div className="pointer-events-none absolute -left-[240px] -top-[240px] size-[480px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.14),transparent_60%)] blur-2xl" />
    </motion.div>
  );
}
