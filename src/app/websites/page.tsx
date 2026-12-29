import type { Metadata } from "next";
import { WebsitesPage } from "@/components/websites-page";
import { websitesPage } from "@/config/websites";
import { contentPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = contentPageMetadata({
  title: websitesPage.title,
  description: websitesPage.description,
  url: websitesPage.url,
});

export default function Page() {
  return <WebsitesPage />;
}
