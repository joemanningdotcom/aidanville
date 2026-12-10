import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { whichAiToolUrl } from "@/config/which-ai-tool";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.canonicalUrl,
      lastModified: "2026-12-10",
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: whichAiToolUrl,
      lastModified: "2026-12-10",
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
