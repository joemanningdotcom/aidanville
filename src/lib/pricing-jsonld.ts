import { howItWorks, site, websiteOffers, type Offer } from "@/config/site";
import { pricingPage } from "@/config/websites";

const areaServed = site.areaServed.map((name) =>
  name === "Tri-Valley"
    ? { "@type": "AdministrativeArea", name }
    : { "@type": "City", name },
);

function offerNode(offer: {
  name: string;
  description: string;
  amount: number;
  billing?: Offer["billing"];
}) {
  const node: Record<string, unknown> = {
    "@type": "Offer",
    name: offer.name,
    description: offer.description,
    price: String(offer.amount),
    priceCurrency: "USD",
    url: pricingPage.url,
    areaServed,
  };

  if (offer.billing === "month") {
    node.priceSpecification = {
      "@type": "UnitPriceSpecification",
      price: String(offer.amount),
      priceCurrency: "USD",
      unitText: "month",
    };
  }

  if (offer.billing === "session") {
    node.priceSpecification = {
      "@type": "UnitPriceSpecification",
      price: String(offer.amount),
      priceCurrency: "USD",
      unitText: "90-minute session",
    };
  }

  return node;
}

export function pricingJsonLd() {
  const offers = [
    offerNode({
      name: websiteOffers.launch.name,
      description: `${websiteOffers.launch.description} ${websiteOffers.launch.payment}`,
      amount: websiteOffers.launch.amount,
    }),
    offerNode({
      name: websiteOffers.care.name,
      description: websiteOffers.care.description,
      amount: websiteOffers.care.amount,
      billing: "month",
    }),
    ...howItWorks.tiers.map((tier) =>
      offerNode({
        name: tier.name,
        description: tier.description,
        amount: tier.amount,
        billing: tier.billing,
      }),
    ),
  ];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        name: site.name,
        url: pricingPage.url,
        email: site.email,
        areaServed,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Published prices",
          itemListElement: offers,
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
            name: "Pricing",
            item: pricingPage.url,
          },
        ],
      },
    ],
  };
}
