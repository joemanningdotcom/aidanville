import { HomePage } from "@/components/home-page";
import { homeFaqs } from "@/config/site";
import { homeFaqJsonLd, localBusinessJsonLd } from "@/lib/metadata";

export default function Page() {
  const business = JSON.stringify(localBusinessJsonLd()).replaceAll("<", "\\u003c");
  const faq = JSON.stringify(homeFaqJsonLd(homeFaqs)).replaceAll("<", "\\u003c");

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: business }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faq }} />
      <HomePage />
    </>
  );
}
