import type { Metadata } from "next";
import { StartPage } from "@/components/start-page";
import { startPage } from "@/config/start";
import { contentPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = contentPageMetadata({
  title: startPage.title,
  description: startPage.description,
  url: startPage.url,
});

export default function Page() {
  return <StartPage />;
}
