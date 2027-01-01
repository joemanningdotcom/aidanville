import { faqItems, faqPage } from "@/config/faq";
import { site } from "@/config/site";

export function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        url: faqPage.url,
        mainEntity: faqItems.map((item) => ({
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
            name: faqPage.crumb,
            item: faqPage.url,
          },
        ],
      },
    ],
  };
}
