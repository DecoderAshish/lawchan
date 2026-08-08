"use client";

import type { LucideIcon } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

import { cn } from "@/lib/utils";

export function AnimatedIcon({
  icon: Icon,
  className,
  hover = "rotate",
}: {
  icon: LucideIcon;
  className?: string;
  hover?: "rotate" | "scale" | "float";
}) {
  const reduceMotion = useReducedMotion();
  const whileHover =
    reduceMotion
      ? undefined
      : hover === "scale"
        ? { scale: 1.05 }
        : hover === "float"
          ? { y: -2 }
          : { rotate: 6 };

  return (
    <motion.span
      aria-hidden
      whileHover={whileHover}
      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
      className={cn("inline-flex", className)}
    >
      <Icon className="size-5" />
    </motion.span>
  );
}
