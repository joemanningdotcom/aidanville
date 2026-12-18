import type { Metadata } from "next";
import { NichePage } from "@/components/niche-page";
import { gyms } from "@/config/gyms";
import { contentPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = contentPageMetadata({
  title: gyms.title,
  description: gyms.description,
  url: gyms.url,
});

export default function Page() {
  return <NichePage page={gyms} />;
}
