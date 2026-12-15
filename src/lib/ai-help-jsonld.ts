import { aiHelpSections, aiHelpUrl, type AiHelpFaq } from "@/config/ai-help";
import { servicePriceRange, site } from "@/config/site";

type Crumb = {
  name: string;
  path: string;
};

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

function professionalService(input: {
  url: string;
  description: string;
  areaServed: readonly string[];
}) {
  return {
    "@type": "ProfessionalService",
    name: site.name,
    description: input.description,
    url: input.url,
    email: site.email,
    priceRange: servicePriceRange(),
    founder: {
      "@type": "Person",
      name: site.owner,
    },
    areaServed: input.areaServed.map(city),
  };
}

function faqPage(url: string, faqs: readonly AiHelpFaq[]) {
  return {
    "@type": "FAQPage",
    url,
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

function breadcrumbList(crumbs: readonly Crumb[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: crumb.path.startsWith("http") ? crumb.path : aiHelpUrl(crumb.path),
    })),
  };
}

export function aiHelpJsonLd(input: {
  url: string;
  description: string;
  areaServed: readonly string[];
  faqs?: readonly AiHelpFaq[];
  crumbs: readonly Crumb[];
}) {
  const graph = [
    professionalService(input),
    ...(input.faqs ? [faqPage(input.url, input.faqs)] : []),
    breadcrumbList(input.crumbs),
  ];

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

export function aiHelpCrumbs(townName?: string, townPath?: string): Crumb[] {
  const crumbs: Crumb[] = [
    { name: aiHelpSections.home, path: site.canonicalUrl },
    { name: aiHelpSections.crumb, path: "/ai-help" },
  ];

  if (townName && townPath) {
    crumbs.push({ name: townName, path: townPath });
  }

  return crumbs;
}
