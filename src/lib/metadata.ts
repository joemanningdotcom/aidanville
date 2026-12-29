import type { Metadata } from "next";
import { site } from "@/config/site";

/** Public site origin used for Open Graph, Twitter, and icon URLs. */
export function getMetadataBase(): URL {
  return new URL(site.canonicalUrl);
}

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "ProfessionalService"],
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
    knowsAbout: [
      "Managed websites",
      "Web design",
      "Website management",
      "Local tech consulting",
      "Local AI consulting",
    ],
    makesOffer: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Web design and website management",
          url: `${site.canonicalUrl}/websites`,
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Tech consulting",
          url: `${site.canonicalUrl}/tech`,
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "AI consulting",
          url: `${site.canonicalUrl}/ai`,
        },
      },
    ],
  };
}

export function homeFaqJsonLd(
  faqs: readonly { question: string; answer: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    url: site.canonicalUrl,
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

/** Canonical, Open Graph, and Twitter tags for a public content page. */
export function contentPageMetadata(page: {
  title: string;
  description: string;
  url: string;
}): Metadata {
  const socialTitle = `${page.title} · ${site.name}`;
  const imageAlt = `${site.name} — ${site.tagline}`;

  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: page.url },
    openGraph: {
      type: "website",
      url: page.url,
      siteName: site.name,
      title: socialTitle,
      description: page.description,
      locale: "en_US",
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: page.description,
      images: ["/twitter-image"],
    },
  };
}
