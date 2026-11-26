import type { Metadata } from "next";

import { Reveal } from "@/components/motion/reveal";
import { SimplePage } from "@/components/page/simple-page";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-jsonld";
import { Card, CardContent } from "@/components/ui/card";
import { seo } from "@/data/seo";
import { site } from "@/data/site";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: seo.pages["/privacy"].title,
  description: seo.pages["/privacy"].description,
  canonicalPath: "/privacy",
});

export default function PrivacyPage() {
  return (
    <SimplePage
      eyebrow="Legal"
      title="Privacy Policy"
      description={`A concise privacy notice for ${site.domain}.`}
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
                <h2 className="text-sm font-black tracking-tight text-foreground">
                  Overview
                </h2>
                <p className="mt-2">
                  This website is a personal portfolio for {site.name} and does
                  not require account creation or login.
                </p>
              </div>

              <div>
                <h2 className="text-sm font-black tracking-tight text-foreground">
                  Contact information
                </h2>
                <p className="mt-2">
                  This site does not run backend contact forms or store visitor
                  submissions. If you reach out via email, LinkedIn, or
                  WhatsApp, your message is used solely to respond to your
                  inquiry.
                </p>
              </div>

              <div>
                <h2 className="text-sm font-black tracking-tight text-foreground">
                  Contact
                </h2>
                <p className="mt-2">
                  For privacy questions, email{" "}
                  <a
                    className="font-semibold text-foreground underline underline-offset-4 hover:text-primary"
                    href={`mailto:${site.contact.email}`}
                  >
                    {site.contact.email}
                  </a>
                  .
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </Reveal>
    </SimplePage>
  );
}
