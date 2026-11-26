import type React from "react";

import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  as: Tag = "h2",
  className,
}: {
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  as?: "h1" | "h2" | "h3";
  className?: string;
}) {
  const headingSize =
    Tag === "h1"
      ? "text-4xl sm:text-6xl"
      : Tag === "h3"
        ? "text-2xl sm:text-3xl"
        : "text-3xl sm:text-4xl";

  return (
    <div className={cn("max-w-2xl", className)}>
      {eyebrow ? (
        <div className="text-xs font-black uppercase tracking-[0.22em] text-primary">
          {eyebrow}
        </div>
      ) : null}
      <Tag className={cn("mt-3 font-black tracking-tight text-foreground", headingSize)}>
        {title}
      </Tag>
      {description ? (
        <p className="mt-3 text-base font-medium leading-7 text-muted-foreground">
          {description}
        </p>
      ) : null}
    </div>
  );
}
