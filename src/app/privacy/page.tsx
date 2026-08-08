import type { Metadata } from "next";

import { SimplePage } from "@/components/page/simple-page";
import { Reveal } from "@/components/motion/reveal";
import { Card, CardContent } from "@/components/ui/card";
import { seo } from "@/data/seo";
import { createPageMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-jsonld";

export const metadata: Metadata = createPageMetadata({
  title: seo.pages["/privacy"].title,
  description: seo.pages["/privacy"].description,
  canonicalPath: "/privacy",
});

export default function PrivacyPage() {
  return (
    <SimplePage
      title="Privacy Policy"
      description="A minimal privacy policy for a static portfolio website."
    >
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy" },
        ]}
      />
      <Reveal variant="blur">
        <Card>
          <CardContent className="p-7">
            <div className="grid gap-6 text-sm font-medium leading-7 text-muted-foreground">
              <div>
                <div className="text-sm font-black tracking-tight text-foreground">
                  Overview
                </div>
                <div className="mt-2">
              This website is a static portfolio and does not require account
              creation.
                </div>
              </div>

              <div>
                <div className="text-sm font-black tracking-tight text-foreground">
                  Data collection
                </div>
                <div className="mt-2">
              The site does not collect personal data directly. If you contact
              Lawchan through email, LinkedIn, or WhatsApp, the information you
              share is used only to respond to your message.
                </div>
              </div>

              <div>
                <div className="text-sm font-black tracking-tight text-foreground">
                  Analytics
                </div>
                <div className="mt-2">
              If analytics are enabled in the future, they will be used only to
              understand website traffic and improve the experience.
                </div>
              </div>

              <div>
                <div className="text-sm font-black tracking-tight text-foreground">
                  Contact
                </div>
                <div className="mt-2">
              For privacy questions, contact{" "}
              <a
                className="font-semibold text-foreground underline underline-offset-4"
                href="mailto:hello@lawchan.in"
              >
                hello@lawchan.in
              </a>
              .
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </Reveal>
    </SimplePage>
  );
}
