import type { Metadata } from "next";
import { NichePage } from "@/components/niche-page";
import { salons } from "@/config/salons";
import { contentPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = contentPageMetadata({
  title: salons.title,
  description: salons.description,
  url: salons.url,
});

export default function Page() {
  return <NichePage page={salons} />;
}
