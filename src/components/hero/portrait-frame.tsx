"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

export function PortraitFrame({
  initials = "LP",
  src,
  alt = "Portrait of Lawchan Prakash Karmali, Social Media Manager",
}: {
  initials?: string;
  src?: string;
  alt?: string;
}) {
  const [failed, setFailed] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      whileHover={reduceMotion ? undefined : { y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className="relative mx-auto aspect-[4/5] w-full max-w-[420px]"
    >
      <div className="absolute inset-0 rounded-[32px] bg-[radial-gradient(circle_at_20%_20%,rgba(37,99,235,0.22),transparent_55%),radial-gradient(circle_at_70%_80%,rgba(96,165,250,0.22),transparent_60%)] blur-2xl" />
      <div className="absolute inset-0 rounded-[32px] border border-white/55 bg-white/50 shadow-[0_26px_90px_rgba(2,8,23,0.18)] backdrop-blur-[18px]" />

      <motion.div
        className="absolute inset-6 rounded-[26px] border border-white/55 bg-[linear-gradient(135deg,rgba(255,255,255,0.65),rgba(255,255,255,0.35))] shadow-[0_18px_60px_rgba(2,8,23,0.12)]"
        animate={reduceMotion ? undefined : { rotate: [0, 1.2, 0] }}
        transition={
          reduceMotion
            ? { duration: 0 }
            : { duration: 8, repeat: Infinity, ease: "easeInOut" }
        }
      />

      <div className="absolute inset-10 overflow-hidden rounded-[22px] bg-[radial-gradient(circle_at_30%_30%,rgba(37,99,235,0.12),rgba(255,255,255,0.65))]">
        {src && !failed ? (
          <Image
            src={src}
            alt={alt}
            fill
            priority
            className="object-cover object-center"
            sizes="(max-width: 1024px) 90vw, 420px"
            onError={() => setFailed(true)}
          />
        ) : (
          <div className="grid h-full w-full place-items-center">
            <div className="text-5xl font-black tracking-tight text-foreground/90">
              {initials}
            </div>
          </div>
        )}
      </div>

      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-10 rounded-[44px] border border-white/40"
        animate={reduceMotion ? undefined : { rotate: 360 }}
        transition={
          reduceMotion
            ? { duration: 0 }
            : { duration: 24, repeat: Infinity, ease: "linear" }
        }
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-16 rounded-[56px] border border-white/30"
        animate={reduceMotion ? undefined : { rotate: -360 }}
        transition={
          reduceMotion
            ? { duration: 0 }
            : { duration: 36, repeat: Infinity, ease: "linear" }
        }
      />
    </motion.div>
  );
}
