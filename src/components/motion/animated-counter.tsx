"use client";

import { animate, useInView, useMotionValue, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";

function formatValue(value: number, fmt: "int" | "percent") {
  if (fmt === "percent") return `${Math.round(value)}%`;
  return `${Math.round(value)}`;
}

export function AnimatedCounter({
  value,
  format: fmt = "int",
  suffix,
  duration = 0.9,
}: {
  value: number;
  format?: "int" | "percent";
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-15% 0px -15% 0px" });
  const reduceMotion = useReducedMotion();
  const target = useMemo(() => Math.max(0, value), [value]);
  const motionValue = useMotionValue(target);
  const [display, setDisplay] = useState(() => formatValue(target, fmt));

  useEffect(() => {
    if (!isInView || reduceMotion) return;
    motionValue.set(0);
    const controls = animate(motionValue, target, {
      duration,
      ease: [0.22, 0.9, 0.12, 1],
      onUpdate: (latest) => setDisplay(formatValue(latest, fmt)),
    });

    return () => controls.stop();
  }, [duration, fmt, isInView, motionValue, reduceMotion, target]);

  return (
    <span ref={ref}>
      {display}
      {suffix ?? ""}
    </span>
  );
}
