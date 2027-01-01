import type { MetadataRoute } from "next";
import { aiHelpHub, aiHelpTowns, aiHelpUrl } from "@/config/ai-help";
import { aiTimeSaverUrl } from "@/config/ai-time-saver";
import { chatPage } from "@/config/chat";
import { consultingPages } from "@/config/consulting";
import { starterPackPages, starterPacks } from "@/config/starter-packs";
import { site } from "@/config/site";
import { startPage } from "@/config/start";
import { pricingPage, websitesPage } from "@/config/websites";
import { whichAiToolUrl } from "@/config/which-ai-tool";

const updated = "2026-12-29";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.canonicalUrl,
      lastModified: updated,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: websitesPage.url,
      lastModified: updated,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: pricingPage.url,
      lastModified: updated,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: startPage.url,
      lastModified: updated,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${site.canonicalUrl}/faq`,
      lastModified: "2027-01-01",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: chatPage.url,
      lastModified: updated,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...consultingPages.map(
      (page): MetadataRoute.Sitemap[number] => ({
        url: page.url,
        lastModified: updated,
        changeFrequency: "monthly",
        priority: 0.9,
      }),
    ),
    {
      url: starterPacks.url,
      lastModified: updated,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...starterPackPages.map(
      (page): MetadataRoute.Sitemap[number] => ({
        url: page.url,
        lastModified: updated,
        changeFrequency: "monthly",
        priority: 0.8,
      }),
    ),
    {
      url: whichAiToolUrl,
      lastModified: updated,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: aiTimeSaverUrl,
      lastModified: updated,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: aiHelpUrl(aiHelpHub.path),
      lastModified: updated,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...aiHelpTowns.map(
      (town): MetadataRoute.Sitemap[number] => ({
        url: aiHelpUrl(town.path),
        lastModified: updated,
        changeFrequency: "monthly",
        priority: 0.8,
      }),
    ),
    {
      url: `${site.canonicalUrl}/demos`,
      lastModified: updated,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${site.canonicalUrl}/demos/copper-joist`,
      lastModified: updated,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: `${site.canonicalUrl}/demos/mira-house`,
      lastModified: updated,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: `${site.canonicalUrl}/demos/fig-foil`,
      lastModified: updated,
      changeFrequency: "monthly",
      priority: 0.4,
    },
  ];
}
