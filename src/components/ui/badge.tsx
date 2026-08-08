import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold tracking-tight backdrop-blur-[18px]",
  {
    variants: {
      variant: {
        glass:
          "bg-white/60 border-white/50 text-foreground shadow-[0_10px_30px_rgba(2,8,23,0.08)]",
        soft: "bg-black/[0.03] border-black/[0.05] text-muted-foreground",
      },
    },
    defaultVariants: {
      variant: "glass",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant, className }))} {...props} />;
}
