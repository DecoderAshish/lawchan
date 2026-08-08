"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RotateCcw } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    void error;
  }, [error]);

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 items-center px-4 py-24">
      <Card className="w-full overflow-hidden">
        <CardContent className="relative p-10 sm:p-12">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(37,99,235,0.16),transparent_55%),radial-gradient(circle_at_80%_70%,rgba(96,165,250,0.16),transparent_60%)]" />
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.72),rgba(255,255,255,0.40))]" />

          <div className="relative">
            <div className="text-xs font-black uppercase tracking-[0.22em] text-primary">
              Something went wrong
            </div>
            <div className="mt-3 text-3xl font-black tracking-tight text-foreground sm:text-4xl">
              The page failed to load cleanly.
            </div>
            <div className="mt-4 max-w-xl text-sm font-medium leading-7 text-muted-foreground">
              Try reloading. If it persists, navigate back home.
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button onClick={reset} withArrow>
                Retry <RotateCcw />
              </Button>
              <Button asChild variant="glass">
                <Link href="/">Back home</Link>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

