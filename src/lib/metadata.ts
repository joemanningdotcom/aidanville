import { site } from "@/config/site";

/**
 * Absolute URLs for images on this deployment.
 * Production prefers the attached domain (or the project’s vercel.app
 * host). Previews use that deployment’s host so cards load before
 * aidanville.com has DNS. The canonical link stays site.canonicalUrl.
 */
export function getMetadataBase(): URL {
  if (
    process.env.VERCEL_ENV === "production" &&
    process.env.VERCEL_PROJECT_PRODUCTION_URL
  ) {
    return new URL(`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`);
  }
  if (process.env.VERCEL_URL) {
    return new URL(`https://${process.env.VERCEL_URL}`);
  }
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
