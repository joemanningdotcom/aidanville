import { websitesPage } from "@/config/websites";
import { site, websiteOffers } from "@/config/site";

export function websitesJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: websitesPage.headline,
        serviceType: "Managed website design, launch, and maintenance",
        description: websitesPage.description,
        url: websitesPage.url,
        provider: {
          "@type": "ProfessionalService",
          name: site.name,
          url: site.canonicalUrl,
          email: site.email,
        },
        areaServed: [
          { "@type": "City", name: "Danville" },
          { "@type": "City", name: "Alamo" },
          { "@type": "City", name: "San Ramon" },
          { "@type": "AdministrativeArea", name: "Tri-Valley" },
        ],
        offers: [
          {
            "@type": "Offer",
            name: websiteOffers.launch.name,
            description: `${websiteOffers.launch.description} ${websiteOffers.launch.payment}`,
            price: String(websiteOffers.launch.amount),
            priceCurrency: "USD",
            url: websitesPage.url,
          },
          {
            "@type": "Offer",
            name: websiteOffers.care.name,
            description: websiteOffers.care.description,
            price: String(websiteOffers.care.amount),
            priceCurrency: "USD",
            url: websitesPage.url,
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price: String(websiteOffers.care.amount),
              priceCurrency: "USD",
              unitText: "month",
            },
          },
        ],
      },
      {
        "@type": "FAQPage",
        url: websitesPage.url,
        mainEntity: websitesPage.faqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };
}
