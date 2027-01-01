import type { Metadata } from "next";
import { FaqPage } from "@/components/faq-page";
import { faqPage } from "@/config/faq";
import { contentPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = contentPageMetadata({
  title: faqPage.title,
  description: faqPage.description,
  url: faqPage.url,
});

export default function Page() {
  return <FaqPage />;
}
