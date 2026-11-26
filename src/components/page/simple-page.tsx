import type React from "react";

import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/typography/section-heading";

export function SimplePage({
  eyebrow = "Lawchan Prakash Karmali",
  title,
  description,
  children,
  className,
}: {
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-6xl px-4 pb-24 pt-10", className)}>
      <Reveal variant="blur">
        <SectionHeading as="h1" eyebrow={eyebrow} title={title} description={description} />
      </Reveal>
      {children ? <div className="mt-10">{children}</div> : null}
    </div>
  );
}
