import { gyms } from "@/config/gyms";
import { howItWorks, site, type PriceTier } from "@/config/site";

function city(name: string) {
  return {
    "@type": "City",
    name,
    containedInPlace: {
      "@type": "State",
      name: "California",
    },
  };
}

function offerNode(tier: PriceTier) {
  const offer: Record<string, unknown> = {
    "@type": "Offer",
    name: tier.name,
    description: tier.description,
    price: String(tier.amount),
    priceCurrency: "USD",
    url: gyms.url,
  };

  if (tier.billing === "month") {
    offer.priceSpecification = {
      "@type": "UnitPriceSpecification",
      price: String(tier.amount),
      priceCurrency: "USD",
      unitText: "month",
    };
  }

  if (tier.billing === "session") {
    offer.priceSpecification = {
      "@type": "UnitPriceSpecification",
      price: String(tier.amount),
      priceCurrency: "USD",
      unitText: "90-minute session",
    };
  }

  return offer;
}

export function gymsJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: gyms.headline,
        serviceType: "Gym and studio front-desk automation",
        description: gyms.description,
        url: gyms.url,
        provider: {
          "@type": "ProfessionalService",
          name: site.name,
          url: site.canonicalUrl,
          email: site.email,
        },
        areaServed: [
          city("Danville"),
          city("Alamo"),
          city("San Ramon"),
          { "@type": "AdministrativeArea", name: "Tri-Valley" },
        ],
        offers: howItWorks.tiers.map(offerNode),
      },
      {
        "@type": "FAQPage",
        url: gyms.url,
        mainEntity: gyms.faqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: site.canonicalUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: gyms.crumb,
            item: gyms.url,
          },
        ],
      },
    ],
  };
}
