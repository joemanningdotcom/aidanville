import { startPage } from "@/config/start";
import { site } from "@/config/site";

export function startJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        url: startPage.url,
        mainEntity: startPage.faqs.map((item) => ({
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
            name: startPage.crumb,
            item: startPage.url,
          },
        ],
      },
    ],
  };
}
