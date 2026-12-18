import type { Metadata } from "next";
import { StarterPacksPage } from "@/components/starter-packs-page";
import { starterPacks } from "@/config/starter-packs";
import { contentPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = contentPageMetadata({
  title: starterPacks.title,
  description: starterPacks.description,
  url: starterPacks.url,
});

export default function Page() {
  return <StarterPacksPage />;
}
