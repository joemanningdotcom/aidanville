import { chatPage } from "@/config/chat";
import { aiHelpHub, aiHelpTowns } from "@/config/ai-help";
import { aiTimeSaver } from "@/config/ai-time-saver";
import { aiConsulting, techConsulting } from "@/config/consulting";
import { starterPackPages, starterPacks } from "@/config/starter-packs";
import { homeFaqs, howItWorks, site } from "@/config/site";
import { whichAiTool } from "@/config/which-ai-tool";

export function llmsTxt(): string {
  const prices = howItWorks.tiers
    .map((tier) => `- ${tier.name}: ${tier.pricePhrase}. ${tier.description}`)
    .join("\n");

  const faqs = homeFaqs
    .map((item) => `### ${item.question}\n\n${item.answer}`)
    .join("\n\n");

  const towns = aiHelpTowns
    .map((town) => `- [${town.title}](${site.canonicalUrl}${town.path}): ${town.summary}`)
    .join("\n");

  const packs = starterPackPages
    .map((page) => `- [${page.navLabel}](${page.url}): ${page.pitch}`)
    .join("\n");

  return `# ${site.name}

> ${site.description}

AI Danville is local consulting for tech and AI. Joe Manning lives in Danville and works with small businesses in Danville, Alamo, San Ramon, Pleasanton, Dublin, and Blackhawk and Diablo. He drives over, or works remotely. The published setup prices are fixed. They are not hourly.

## Services

- [${techConsulting.headline}](${techConsulting.url}): ${techConsulting.answer}
- [${aiConsulting.headline}](${aiConsulting.url}): ${aiConsulting.answer}

## Published AI setup prices

${prices}

${howItWorks.footnote}

Tech consulting that is not on this list gets a fixed price before any work starts. That price is not published here.

## Local pages

- [${aiHelpHub.title}](${site.canonicalUrl}${aiHelpHub.path})
${towns}

## Starter packs

Gyms and studios are the lead niche.

- [${starterPacks.title}](${starterPacks.url})
${packs}

## Chat

- [${chatPage.title}](${chatPage.url}): ${chatPage.description}

## Free pages

- [${whichAiTool.title}](${site.canonicalUrl}${whichAiTool.path})
- [${aiTimeSaver.title}](${site.canonicalUrl}${aiTimeSaver.path})

## Questions

${faqs}

## Contact

- Email: ${site.email}
- Site: ${site.canonicalUrl}
`;
}
