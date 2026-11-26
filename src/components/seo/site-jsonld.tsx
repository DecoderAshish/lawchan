import { JsonLd } from "@/components/seo/json-ld";
import { seo } from "@/data/seo";
import { site } from "@/data/site";

export const personId = `${seo.siteUrl}/#person`;
export const websiteId = `${seo.siteUrl}/#website`;

export function SiteJsonLd() {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": personId,
    name: site.name,
    url: seo.siteUrl,
    image: `${seo.siteUrl}/portrait.jpg`,
    jobTitle: site.title,
    description: seo.pages["/"].description,
    email: `mailto:${site.contact.email}`,
    homeLocation: {
      "@type": "Place",
      name: site.location,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Ranchi",
        addressRegion: "Jharkhand",
        addressCountry: "IN",
      },
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Ramgarh College",
    },
    knowsAbout: [
      "Social Media Management",
      "Content Strategy",
      "Short-Form Video Editing",
      "Social Media Optimization",
      "Performance Reporting",
      "Instagram",
      "YouTube",
      "LinkedIn",
    ],
    sameAs: [site.contact.linkedin, site.contact.instagram],
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    name: seo.siteName,
    url: seo.siteUrl,
    inLanguage: "en-IN",
    about: { "@id": personId },
    publisher: { "@id": personId },
  };

  return (
    <>
      <JsonLd data={person} />
      <JsonLd data={website} />
    </>
  );
}
