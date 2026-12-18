import type { Metadata } from "next";
import { NichePage } from "@/components/niche-page";
import { realtors } from "@/config/realtors";
import { contentPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = contentPageMetadata({
  title: realtors.title,
  description: realtors.description,
  url: realtors.url,
});

export default function Page() {
  return <NichePage page={realtors} />;
}
