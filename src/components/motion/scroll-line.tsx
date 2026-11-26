"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";

import { cn } from "@/lib/utils";

export function ScrollLine({
  className,
  orientation = "vertical",
}: {
  className?: string;
  orientation?: "vertical" | "horizontal";
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.15"],
  });

  const progress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 34,
    mass: 0.3,
  });

  const scale = useTransform(progress, [0, 1], [0.02, 1]);

  return (
    <div ref={ref} aria-hidden="true" className={cn("relative", className)}>
      <div className="absolute inset-0 rounded-full bg-black/[0.06]" />
      <motion.div
        style={
          reduceMotion
            ? undefined
            : orientation === "horizontal"
              ? { scaleX: scale, transformOrigin: "left" }
              : { scaleY: scale, transformOrigin: "top" }
        }
        className="absolute inset-0 rounded-full bg-[linear-gradient(135deg,rgba(37,99,235,0.75),rgba(96,165,250,0.65))]"
      />
    </div>
  );
}
