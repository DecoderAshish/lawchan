"use client";

import { Check, Copy } from "lucide-react";
import { motion } from "framer-motion";
import { useCallback, useState } from "react";

import { cn } from "@/lib/utils";
import { useToast } from "@/components/ui/toast-provider";

export function CopyButton({
  value,
  className,
  label = "Copy",
}: {
  value: string;
  className?: string;
  label?: string;
}) {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const onCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      toast({ title: "Copied successfully", variant: "success" });
      window.setTimeout(() => setCopied(false), 1200);
    } catch {
      setCopied(false);
      toast({ title: "Copy failed", variant: "error" });
    }
  }, [toast, value]);

  return (
    <motion.button
      type="button"
      onClick={onCopy}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-white/55 bg-white/65 px-4 py-2 text-xs font-semibold text-foreground shadow-[0_14px_40px_rgba(2,8,23,0.10)] backdrop-blur-[18px] transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-[0_24px_60px_rgba(2,8,23,0.14)]",
        className
      )}
    >
      {copied ? <Check className="size-4 text-primary" /> : <Copy className="size-4" />}
      <span>{copied ? "Copied" : label}</span>
    </motion.button>
  );
}
