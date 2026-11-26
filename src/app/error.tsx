"use client";

import { RotateCcw } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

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
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(37,99,235,0.16),transparent_55%),radial-gradient(circle_at_80%_70%,rgba(96,165,250,0.16),transparent_60%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.72),rgba(255,255,255,0.40))]"
          />

          <div className="relative">
            <div className="text-xs font-black uppercase tracking-[0.22em] text-primary">
              Something went wrong
            </div>
            <h1 className="mt-3 text-3xl font-black tracking-tight text-foreground sm:text-4xl">
              The page failed to load cleanly.
            </h1>
            <p className="mt-4 max-w-xl text-sm font-medium leading-7 text-muted-foreground">
              Try reloading. If it persists, navigate back home.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button onClick={reset}>
                Retry <RotateCcw aria-hidden="true" />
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
