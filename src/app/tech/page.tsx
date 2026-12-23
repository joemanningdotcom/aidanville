import type { Metadata } from "next";
import { ConsultingPageView } from "@/components/consulting-page";
import { techConsulting } from "@/config/consulting";
import { contentPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = contentPageMetadata({
  title: techConsulting.title,
  description: techConsulting.description,
  url: techConsulting.url,
});

export default function Page() {
  return <ConsultingPageView page={techConsulting} />;
}
