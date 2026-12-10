import { site } from "@/config/site";

/** Public site origin used for Open Graph, Twitter, and icon URLs. */
export function getMetadataBase(): URL {
  return new URL(site.canonicalUrl);
}

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    description: site.description,
    url: site.canonicalUrl,
    email: site.email,
    founder: {
      "@type": "Person",
      name: site.owner,
    },
    areaServed: [...site.areaServed],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Danville",
      addressRegion: "CA",
      addressCountry: "US",
    },
  };
}
