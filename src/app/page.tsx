import { HomePage } from "@/components/home-page";
import { localBusinessJsonLd } from "@/lib/metadata";

export default function Page() {
  const jsonLd = JSON.stringify(localBusinessJsonLd()).replaceAll("<", "\\u003c");

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <HomePage />
    </>
  );
}
