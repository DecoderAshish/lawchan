"use client";

import { ChevronUp } from "lucide-react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { useState } from "react";

import { Button } from "@/components/ui/button";

export function BackToTop() {
  const { scrollY } = useScroll();
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, "change", (v) => setVisible(v > 600));

  return (
    <motion.div
      initial={false}
      animate={
        visible
          ? { opacity: 1, y: 0, pointerEvents: "auto" }
          : { opacity: 0, y: 10, pointerEvents: "none" }
      }
      transition={{ duration: reduceMotion ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
      className="fixed bottom-6 right-6 z-[90]"
    >
      <Button
        variant="glass"
        size="icon"
        aria-label="Back to top"
        magnetic
        withArrow={false}
        onClick={() => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" })}
      >
        <ChevronUp />
      </Button>
    </motion.div>
  );
}
