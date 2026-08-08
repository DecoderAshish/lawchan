"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { CheckCircle2, Info, TriangleAlert, XCircle } from "lucide-react";

import { cn } from "@/lib/utils";

type ToastVariant = "success" | "error" | "warning" | "info";

export type ToastInput = {
  title: string;
  description?: string;
  variant?: ToastVariant;
  durationMs?: number;
};

type ToastItem = Required<ToastInput> & { id: number };

type ToastContextValue = {
  toast: (input: ToastInput) => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

function iconFor(variant: ToastVariant) {
  if (variant === "success") return CheckCircle2;
  if (variant === "error") return XCircle;
  if (variant === "warning") return TriangleAlert;
  return Info;
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const reduceMotion = useReducedMotion();

  const toast = useCallback((input: ToastInput) => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    const item: ToastItem = {
      id,
      title: input.title,
      description: input.description ?? "",
      variant: input.variant ?? "success",
      durationMs: input.durationMs ?? 2200,
    };
    setItems((prev) => [...prev, item].slice(-4));
    window.setTimeout(() => {
      setItems((prev) => prev.filter((t) => t.id !== id));
    }, item.durationMs);
  }, []);

  const value = useMemo(() => ({ toast }), [toast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="pointer-events-none fixed right-4 top-5 z-[100] grid w-[min(420px,calc(100vw-2rem))] gap-3">
        <AnimatePresence mode="popLayout">
          {items.map((t) => {
            const Icon = iconFor(t.variant);
            return (
              <motion.div
                key={t.id}
                initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -10, filter: "blur(10px)" }}
                animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -10, filter: "blur(10px)" }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className={cn(
                  "pointer-events-auto relative overflow-hidden rounded-[var(--radius)] border border-white/55 bg-white/70 p-4 shadow-[0_26px_90px_rgba(2,8,23,0.18)] backdrop-blur-[18px]"
                )}
              >
                <div className="pointer-events-none absolute inset-0 bg-[url('/noise.svg')] opacity-[0.14] mix-blend-overlay" />
                <div className="relative flex items-start gap-3">
                  <div className="grid size-10 place-items-center rounded-2xl border border-white/55 bg-white/55 shadow-[0_14px_40px_rgba(2,8,23,0.10)] backdrop-blur-[18px]">
                    <Icon className={cn("size-5", t.variant === "success" ? "text-emerald-600" : t.variant === "error" ? "text-rose-600" : t.variant === "warning" ? "text-amber-600" : "text-primary")} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-black tracking-tight text-foreground">
                      {t.title}
                    </div>
                    {t.description ? (
                      <div className="mt-1 text-sm font-medium leading-7 text-muted-foreground">
                        {t.description}
                      </div>
                    ) : null}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}
