import type { MetadataRoute } from "next";
import { site } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.canonicalUrl,
      lastModified: "2026-12-10",
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
