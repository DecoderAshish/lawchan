import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Reveal } from "@/components/motion/reveal";

export default function NotFound() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 items-center px-4 py-24">
      <Reveal variant="blur" className="w-full">
        <Card className="w-full overflow-hidden">
          <CardContent className="relative p-10 sm:p-12">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(37,99,235,0.16),transparent_55%),radial-gradient(circle_at_80%_70%,rgba(96,165,250,0.16),transparent_60%)]" />
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.72),rgba(255,255,255,0.40))]" />

            <div className="relative grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
              <div>
                <div className="text-xs font-black uppercase tracking-[0.22em] text-primary">
                  404
                </div>
                <div className="mt-3 text-3xl font-black tracking-tight text-foreground sm:text-4xl">
                  Looks like this page got lost in the algorithm.
                </div>
                <div className="mt-4 max-w-xl text-sm font-medium leading-7 text-muted-foreground">
                  Try heading back home — the rest of the story is still very much alive.
                </div>
                <div className="mt-8">
                  <Link
                    href="/"
                    className="inline-flex items-center gap-2 rounded-full border border-white/55 bg-white/65 px-6 py-3 text-sm font-semibold text-foreground shadow-[0_16px_36px_rgba(2,8,23,0.10)] backdrop-blur-[18px] transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-[0_24px_60px_rgba(2,8,23,0.14)]"
                  >
                    <ArrowLeft className="size-4" /> Back home
                  </Link>
                </div>
              </div>

              <div className="relative mx-auto aspect-square w-full max-w-[360px]">
                <div className="absolute inset-0 rounded-[40px] border border-white/55 bg-white/45 shadow-[0_26px_90px_rgba(2,8,23,0.14)] backdrop-blur-[18px]" />
                <div className="absolute inset-7 rounded-[30px] bg-[radial-gradient(circle_at_30%_30%,rgba(37,99,235,0.20),transparent_55%),radial-gradient(circle_at_70%_70%,rgba(96,165,250,0.18),transparent_60%)]" />
                <div className="absolute inset-14 rounded-[24px] border border-white/55 bg-white/55" />
              </div>
            </div>
          </CardContent>
        </Card>
      </Reveal>
    </div>
  );
}
