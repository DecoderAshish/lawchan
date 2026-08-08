import type React from "react";

import { GlobalBackground } from "@/components/background/global-background";
import { BackToTop } from "@/components/layout/back-to-top";
import { MouseGlow } from "@/components/layout/mouse-glow";
import { RouteTransition } from "@/components/layout/route-transition";
import { ScrollProgress } from "@/components/layout/scroll-progress";
import { Navbar } from "@/components/nav/navbar";
import { SiteFooter } from "@/components/footer/site-footer";
import { ToastProvider } from "@/components/ui/toast-provider";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <ToastProvider>
      <div className="relative flex min-h-screen flex-col">
        <ScrollProgress />
        <GlobalBackground />
        <MouseGlow />
        <Navbar />
        <main className="relative flex-1">
          <RouteTransition>{children}</RouteTransition>
        </main>
        <SiteFooter />
        <BackToTop />
      </div>
    </ToastProvider>
  );
}
