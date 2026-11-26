"use client";

import type React from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";

import { cn } from "@/lib/utils";

type RevealVariant = "fade" | "up" | "down" | "scale" | "blur";

export function Reveal({
  children,
  className,
  variant = "up",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  variant?: RevealVariant;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { margin: "-8% 0px -8% 0px", once: true });
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={cn(className)}>{children}</div>;
  }

  const variants = {
    fade: { opacity: 0.92 },
    up: { opacity: 0.92, y: 14 },
    down: { opacity: 0.92, y: -14 },
    scale: { opacity: 0.92, scale: 0.98 },
    blur: { opacity: 0.92, y: 12 },
  } as const;

  return (
    <motion.div
      ref={ref}
      className={cn(className)}
      initial={variants[variant]}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : undefined}
      transition={{ duration: 0.45, ease: [0.21, 0.47, 0.12, 0.99], delay }}
    >
      {children}
    </motion.div>
  );
}
