import { JsonLd } from "@/components/seo/json-ld";
import { seo } from "@/data/seo";

export type BreadcrumbItem = { name: string; path: string };

export function BreadcrumbJsonLd({ items }: { items: BreadcrumbItem[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: it.name,
      item: `${seo.siteUrl}${it.path}`,
    })),
  };

  return <JsonLd data={data} />;
}

