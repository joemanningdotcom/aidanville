import type { Metadata } from "next";
import { NichePage } from "@/components/niche-page";
import { dentists } from "@/config/dentists";
import { contentPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = contentPageMetadata({
  title: dentists.title,
  description: dentists.description,
  url: dentists.url,
});

export default function Page() {
  return <NichePage page={dentists} />;
}
