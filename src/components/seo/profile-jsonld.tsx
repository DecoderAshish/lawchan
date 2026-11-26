import { JsonLd } from "@/components/seo/json-ld";
import { personId } from "@/components/seo/site-jsonld";
import { seo } from "@/data/seo";
import { site } from "@/data/site";

export function ProfileJsonLd() {
  const url = `${seo.siteUrl}/about`;
  const data = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${url}#profilepage`,
    url,
    name: `About ${site.name}`,
    description: seo.pages["/about"].description,
    inLanguage: "en-IN",
    mainEntity: {
      "@id": personId,
    },
  };

  return <JsonLd data={data} />;
}
