import type { NichePageContent } from "@/config/niche";
import { starterPacks, starterPackPages } from "@/config/starter-packs";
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

function offerNode(tier: PriceTier, url: string) {
  const offer: Record<string, unknown> = {
    "@type": "Offer",
    name: tier.name,
    description: tier.description,
    price: String(tier.amount),
    priceCurrency: "USD",
    url,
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

const areaServed = [
  city("Danville"),
  city("Alamo"),
  city("San Ramon"),
  { "@type": "AdministrativeArea", name: "Tri-Valley" },
];

function provider() {
  return {
    "@type": "ProfessionalService",
    name: site.name,
    url: site.canonicalUrl,
    email: site.email,
  };
}

export function nicheJsonLd(page: NichePageContent) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: page.headline,
        serviceType: page.serviceType,
        description: page.description,
        url: page.url,
        provider: provider(),
        areaServed,
        offers: howItWorks.tiers.map((tier) => offerNode(tier, page.url)),
      },
      {
        "@type": "FAQPage",
        url: page.url,
        mainEntity: page.faqs.map((item) => ({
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
            name: starterPacks.crumb,
            item: starterPacks.url,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: page.crumb,
            item: page.url,
          },
        ],
      },
    ],
  };
}

export function starterPacksJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: starterPacks.headline,
        serviceType: starterPacks.serviceType,
        description: starterPacks.description,
        url: starterPacks.url,
        provider: provider(),
        areaServed,
        offers: howItWorks.tiers.map((tier) => offerNode(tier, starterPacks.url)),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: starterPacks.headline,
          itemListElement: starterPackPages.map((page, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "Offer",
              name: page.headline,
              description: page.pitch,
              url: page.url,
            },
          })),
        },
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
            name: starterPacks.crumb,
            item: starterPacks.url,
          },
        ],
      },
    ],
  };
}
