import type { Metadata } from "next";
import { ConsultingPageView } from "@/components/consulting-page";
import { aiConsulting } from "@/config/consulting";
import { contentPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = contentPageMetadata({
  title: aiConsulting.title,
  description: aiConsulting.description,
  url: aiConsulting.url,
});

export default function Page() {
  return <ConsultingPageView page={aiConsulting} />;
}
