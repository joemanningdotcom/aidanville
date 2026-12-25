import type { Metadata } from "next";
import { NichePage } from "@/components/niche-page";
import { contractors } from "@/config/contractors";
import { contentPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = contentPageMetadata({
  title: contractors.title,
  description: contractors.description,
  url: contractors.url,
});

export default function Page() {
  return <NichePage page={contractors} />;
}
