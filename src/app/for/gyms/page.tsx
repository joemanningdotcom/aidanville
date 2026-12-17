import type { Metadata } from "next";
import { GymsPage } from "@/components/gyms-page";
import { gyms } from "@/config/gyms";
import { contentPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = contentPageMetadata({
  title: gyms.title,
  description: gyms.description,
  url: gyms.url,
});

export default function Page() {
  return <GymsPage />;
}
