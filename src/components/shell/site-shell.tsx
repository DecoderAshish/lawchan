import type React from "react";

import { GlobalBackground } from "@/components/background/global-background";
import { SiteFooter } from "@/components/footer/site-footer";
import { BackToTop } from "@/components/layout/back-to-top";
import { MouseGlow } from "@/components/layout/mouse-glow";
import { RouteTransition } from "@/components/layout/route-transition";
import { ScrollProgress } from "@/components/layout/scroll-progress";
import { Navbar } from "@/components/nav/navbar";
import { ToastProvider } from "@/components/ui/toast-provider";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <ToastProvider>
      <div className="relative flex min-h-screen flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-primary focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-primary-foreground focus:shadow-lg"
        >
          Skip to main content
        </a>
        <ScrollProgress />
        <GlobalBackground />
        <MouseGlow />
        <Navbar />
        <main id="main-content" className="relative flex-1" tabIndex={-1}>
          <RouteTransition>{children}</RouteTransition>
        </main>
        <SiteFooter />
        <BackToTop />
      </div>
    </ToastProvider>
  );
}
