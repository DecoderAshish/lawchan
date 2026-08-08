import { cn } from "@/lib/utils";

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[var(--radius)] border border-white/55 bg-white/45 shadow-[0_18px_60px_rgba(2,8,23,0.10)] backdrop-blur-[18px]",
        className
      )}
    >
      <div className="absolute inset-0 bg-[linear-gradient(to_right,transparent,rgba(255,255,255,0.70),transparent)] opacity-60 animate-shimmer" />
      <div className="absolute inset-0 bg-[url('/noise.svg')] opacity-[0.14] mix-blend-overlay" />
    </div>
  );
}
