import type { Metadata } from "next";
import { NichePage } from "@/components/niche-page";
import { restaurants } from "@/config/restaurants";
import { contentPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = contentPageMetadata({
  title: restaurants.title,
  description: restaurants.description,
  url: restaurants.url,
});

export default function Page() {
  return <NichePage page={restaurants} />;
}
