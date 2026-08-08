import { JsonLd } from "@/components/seo/json-ld";
import { seo } from "@/data/seo";
import { site } from "@/data/site";

export function SiteJsonLd() {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url: seo.siteUrl,
    jobTitle: site.title,
    sameAs: [site.contact.linkedin, site.contact.instagram, site.contact.whatsapp],
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: seo.siteUrl,
    url: seo.siteUrl,
    inLanguage: seo.locale,
  };

  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: seo.siteUrl,
    sameAs: [site.contact.linkedin, site.contact.instagram],
  };

  return (
    <>
      <JsonLd data={person} />
      <JsonLd data={website} />
      <JsonLd data={organization} />
    </>
  );
}

