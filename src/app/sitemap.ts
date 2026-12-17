import type { MetadataRoute } from "next";
import { aiHelpHub, aiHelpTowns, aiHelpUrl } from "@/config/ai-help";
import { aiTimeSaverUrl } from "@/config/ai-time-saver";
import { gyms } from "@/config/gyms";
import { site } from "@/config/site";
import { whichAiToolUrl } from "@/config/which-ai-tool";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.canonicalUrl,
      lastModified: "2026-12-17",
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: gyms.url,
      lastModified: "2026-12-17",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: whichAiToolUrl,
      lastModified: "2026-12-11",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: aiTimeSaverUrl,
      lastModified: "2026-12-11",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: aiHelpUrl(aiHelpHub.path),
      lastModified: "2026-12-17",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...aiHelpTowns.map(
      (town): MetadataRoute.Sitemap[number] => ({
        url: aiHelpUrl(town.path),
        lastModified: "2026-12-17",
        changeFrequency: "monthly",
        priority: 0.8,
      }),
    ),
  ];
}
