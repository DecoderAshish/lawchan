"use client";

import { animate, useInView, useMotionValue } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";

function format(value: number, format: "int" | "percent") {
  if (format === "percent") return `${Math.round(value)}%`;
  return `${Math.round(value)}`;
}

export function AnimatedCounter({
  value,
  format: fmt = "int",
  suffix,
  duration = 1.2,
}: {
  value: number;
  format?: "int" | "percent";
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-15% 0px -15% 0px" });
  const motionValue = useMotionValue(0);
  const [display, setDisplay] = useState("0");
  const target = useMemo(() => Math.max(0, value), [value]);

  useEffect(() => {
    if (!isInView) return;

    const controls = animate(motionValue, target, {
      duration,
      ease: [0.22, 0.9, 0.12, 1],
      onUpdate: (latest) => setDisplay(format(latest, fmt)),
    });

    return () => controls.stop();
  }, [duration, fmt, isInView, motionValue, target]);

  return (
    <span ref={ref}>
      {display}
      {suffix ?? ""}
    </span>
  );
}
