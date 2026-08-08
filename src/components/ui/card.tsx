import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const cardVariants = cva(
  "relative overflow-hidden border text-card-foreground backdrop-blur-[18px] transition-[transform,box-shadow,border-color,background-color]",
  {
    variants: {
      variant: {
        default: "bg-card border-white/45 shadow-[0_18px_60px_rgba(2,8,23,0.10)]",
        hero: "bg-white/45 border-white/55 shadow-[0_26px_90px_rgba(2,8,23,0.12)]",
        bento:
          "bg-white/55 border-white/55 shadow-[0_18px_60px_rgba(2,8,23,0.10)]",
        interactive:
          "bg-white/55 border-white/55 shadow-[0_18px_60px_rgba(2,8,23,0.10)] hover:-translate-y-2 hover:shadow-[0_26px_90px_rgba(2,8,23,0.14)]",
      },
      size: {
        sm: "rounded-[18px]",
        md: "rounded-[var(--radius)]",
        lg: "rounded-[28px]",
        hero: "rounded-[44px]",
      },
      glow: {
        true: "before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_var(--spot-x,50%)_var(--spot-y,35%),rgba(37,99,235,0.18),transparent_55%)] before:opacity-70 before:transition-opacity hover:before:opacity-90",
        false: "",
      },
      noise: {
        true: "after:pointer-events-none after:absolute after:inset-0 after:bg-[url('/noise.svg')] after:opacity-[0.18] after:mix-blend-overlay",
        false: "",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
      glow: true,
      noise: true,
    },
  }
);

export interface CardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {}

export const Card = React.forwardRef<
  HTMLDivElement,
  CardProps
>(({ className, variant, size, glow, noise, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      cardVariants({ variant, size, glow, noise }),
      className
    )}
    {...props}
  />
));

Card.displayName = "Card";

export const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("p-6 pb-0", className)} {...props} />
));

CardHeader.displayName = "CardHeader";

export const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("p-6", className)} {...props} />
));

CardContent.displayName = "CardContent";
