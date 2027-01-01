import { chatPage } from "@/config/chat";
import { aiHelpHub, aiHelpTowns } from "@/config/ai-help";
import { aiTimeSaver } from "@/config/ai-time-saver";
import { aiConsulting, techConsulting } from "@/config/consulting";
import { starterPackPages, starterPacks } from "@/config/starter-packs";
import { homeFaqs, howItWorks, site, websiteOffers } from "@/config/site";
import { faqPage } from "@/config/faq";
import { startPage } from "@/config/start";
import { pricingPage, websitesPage } from "@/config/websites";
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

AI Danville builds a website you can update by email. Joe Manning is the one local person in Danville who handles the website and the client’s domain, business email, and other everyday tech, at a published fixed price, with no hourly billing. He also does local consulting for tech and AI. He works with small businesses in Danville, Alamo, San Ramon, Pleasanton, Dublin, and Blackhawk and Diablo. He drives over, or works remotely.

## Services

- [${websitesPage.headline}](${websitesPage.url}): ${websitesPage.pitch} ${websiteOffers.launch.name} is ${websiteOffers.launch.pricePhrase}. ${websiteOffers.launch.payment} ${websiteOffers.care.name} is ${websiteOffers.care.pricePhrase}. It is the recommended default, and it is still optional.
- [${techConsulting.headline}](${techConsulting.url}): ${techConsulting.answer}
- [${aiConsulting.headline}](${aiConsulting.url}): ${aiConsulting.answer}
- [${pricingPage.headline}](${pricingPage.url}): ${pricingPage.intro}
- [${startPage.headline}](${startPage.url}): ${startPage.intro[0]}
- [${faqPage.headline}](${faqPage.url}): ${faqPage.description}

## Published prices

- ${websiteOffers.launch.name}: ${websiteOffers.launch.pricePhrase}. ${websiteOffers.launch.payment} ${websiteOffers.launch.description}
- ${websiteOffers.care.name}: ${websiteOffers.care.pricePhrase}. ${websiteOffers.care.description}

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

- [${startPage.headline}](${startPage.url}): ${startPage.automationLead}
- [${whichAiTool.title}](${site.canonicalUrl}${whichAiTool.path})
- [${aiTimeSaver.title}](${site.canonicalUrl}${aiTimeSaver.path})

## Common questions

Short answers about websites, tech help, AI setups, prices, and the towns AI Danville serves are on [${faqPage.headline}](${faqPage.url}).

## Questions

${faqs}

## Contact

- Email: ${site.email}
- Site: ${site.canonicalUrl}
`;
}
