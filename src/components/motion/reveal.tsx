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
  const isInView = useInView(ref, { margin: "-10% 0px -10% 0px", once: true });
  const reduceMotion = useReducedMotion();

  const variants = {
    fade: { opacity: 0 },
    up: { opacity: 0, y: 22 },
    down: { opacity: 0, y: -22 },
    scale: { opacity: 0, scale: 0.96 },
    blur: { opacity: 0, y: 18, filter: "blur(10px)" },
  } as const;

  const visible =
    variant === "blur"
      ? { opacity: 1, y: 0, filter: "blur(0px)" }
      : { opacity: 1, y: 0, scale: 1 };

  return (
    <motion.div
      ref={ref}
      className={cn(className)}
      initial={variants[variant]}
      animate={isInView ? visible : undefined}
      transition={
        reduceMotion
          ? { duration: 0 }
          : { duration: 0.72, ease: [0.21, 0.47, 0.12, 0.99], delay }
      }
    >
      {children}
    </motion.div>
  );
}
