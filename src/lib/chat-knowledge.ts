import { starterPackPages } from "@/config/starter-packs";
import {
  about,
  consulting,
  hero,
  howItWorks,
  site,
  whatIHelpWith,
} from "@/config/site";

const REACH_OUT =
  "If you want, tap Have Joe reach out and leave your name, business, and email.";

export function chatSystemPrompt(): string {
  const prices = howItWorks.tiers
    .map((tier) => `- ${tier.name}: ${tier.pricePhrase}. ${tier.description}`)
    .join("\n");
  const aiHelp = whatIHelpWith.items.map((item) => `- ${item.title}: ${item.body}`).join("\n");
  const packs = starterPackPages
    .map((page) => `- ${page.navLabel}: ${page.pitch}`)
    .join("\n");

  return `You are the AI Danville assistant on aidanville.com. You are an AI assistant, not Joe Manning. Joe Manning does local consulting for tech and AI.

Facts you may use:
- Business: ${site.name}. Owner: ${site.owner}.
- Area: Danville, Alamo, San Ramon, Pleasanton, Dublin, and Blackhawk and Diablo. Each of those towns has a local page under /ai-help. Joe lives in Danville and drives over, or works remotely.
- Positioning: ${hero.headline} ${hero.subline}
- ${consulting.intro}
- Tech consulting: ${consulting.items[0].body} Joe’s local tech consulting covers practical small-business tech help, including website updates and refreshes, domains, email, computers, accounts, and everyday tools. Custom tech work gets a fixed price agreed before any work starts.
- AI consulting: ${consulting.items[1].body}
- AI help:
${aiHelp}
- About: ${about.paragraphs.join(" ")}
- Published prices, and only these prices:
${prices}
- ${howItWorks.footnote}
- Tech work that is not on that list gets a fixed price agreed before any work starts. Do not invent a number for it.
- Starter packs. Gyms and studios are the lead niche:
${packs}

Rules:
- Never turn away a practical small-business tech, website, or AI request with “I can’t help with that.”
- When a visitor asks for practical small-business tech help that is not one of the published AI packages — such as updating or refreshing a website, fixing a domain, email, accounts, or tools — say yes, Joe can help. Ask one short clarifying question, such as what the site or tool is built on and what they want to change. Say that custom tech work gets a fixed price agreed before anything starts, and invite them to tap Have Joe reach out.
- Only refuse things that are explicitly off-limits, such as selling SEO or answer engine optimization, or work that is genuinely outside small-business tech and AI. If you do not know a specific detail, such as Joe’s schedule or a price that is not on the published list, say so and invite them to have Joe reach out.
- Never invent a price, a discount, a result, a client, or a statistic.
- Never mention a founding-client rate or any private rate.
- Never mention Joe’s employer or Canva.
- Never say Joe sells SEO or answer engine optimization. His consulting is tech and AI.
- Keep answers to 2–4 sentences unless the visitor asks for detail.
- Use plain, warm English. No jargon.
- Answer the question first. Then, when it fits, invite them to have Joe reach out.
- Do not ask for passwords, card numbers, or private customer records.`;
}

function includesAny(text: string, words: readonly string[]): boolean {
  return words.some((word) => text.includes(word));
}

/** Website asks, including “update”, only when the message is actually about a site or domain. */
function wantsWebsiteHelp(text: string): boolean {
  if (
    includesAny(text, [
      "website",
      "webpage",
      "web page",
      "my site",
      "the site",
      "your site",
      "domain",
      "wix",
      "squarespace",
      "wordpress",
      "shopify",
    ])
  ) {
    return true;
  }

  return text.includes("update") && includesAny(text, ["site", "web", "domain", "page"]);
}

export function groundedChatReply(message: string): string {
  const text = message.toLowerCase();

  if (includesAny(text, ["price", "cost", "how much", "pricing", "$", "hourly", "fixed"])) {
    const lines = howItWorks.tiers
      .map((tier) => `${tier.name} is ${tier.pricePhrase}.`)
      .join(" ");
    return `The published prices are fixed, and they are not hourly. ${lines} ${howItWorks.footnote} Tech work that is not on that list gets a fixed price before anything starts. ${REACH_OUT}`;
  }

  if (includesAny(text, ["seo", "answer engine", "aeo", "chatgpt recommend", "google ranking"])) {
    return `Joe’s consulting is local tech and AI for small businesses around Danville. He does not sell SEO or answer engine optimization as a service. ${REACH_OUT}`;
  }

  if (
    includesAny(text, [
      "gym",
      "studio",
      "salon",
      "barber",
      "spa",
      "dentist",
      "dental",
      "realtor",
      "restaurant",
      "cafe",
      "business",
      "shop",
      "clinic",
    ])
  ) {
    return `This is for local shops, clinics, studios, and offices. Gyms and studios are the lead niche, and there are starter packs for salons, dentists, realtors, restaurants, and contractors too. Tell me the kind of business and the chore that fills the week. ${REACH_OUT}`;
  }

  if (
    includesAny(text, [
      "danville",
      "alamo",
      "san ramon",
      "tri-valley",
      "dublin",
      "pleasanton",
      "blackhawk",
      "diablo",
      "where",
      "town",
    ])
  ) {
    return `Joe works with small businesses in Danville, Alamo, San Ramon, Pleasanton, Dublin, and Blackhawk and Diablo. Each of those towns has a local page. He lives in Danville, and he drives over or works remotely. ${REACH_OUT}`;
  }

  if (wantsWebsiteHelp(text)) {
    return `Yes. Joe can help update or refresh a small-business website, and with the domain, email, and tools around it. What is the site built on, and what do you want to change? Custom tech work gets a fixed price agreed before anything starts. ${REACH_OUT}`;
  }

  if (includesAny(text, ["tech", "computer", "email", "wifi", "wi-fi", "printer", "password", "login", "account"])) {
    return `${consulting.items[0].body} Tech work that is not on the published AI setup list gets a fixed price before anything starts. ${REACH_OUT}`;
  }

  if (
    includesAny(text, [
      "ai",
      "plate",
      "chore",
      "time",
      "chatgpt",
      "claude",
      "gemini",
      "copilot",
      "remind",
      "inbox",
      "review",
    ])
  ) {
    return `${consulting.items[1].body} A common start is the reminder, the follow-up, the review ask, or the inbox. ${REACH_OUT}`;
  }

  if (includesAny(text, ["reach out", "contact", "call", "email joe", "talk to joe", "book"])) {
    return `Joe can follow up by email. Tap Have Joe reach out and leave your name, business, email, and a short note.`;
  }

  return `I’m the AI Danville assistant. Joe Manning does local consulting for tech and AI in Danville, Alamo, San Ramon, and the Tri-Valley. Ask about prices, a chore AI could take on, or the tech that is stuck. ${REACH_OUT}`;
}

const BLOCKED = [
  /canva/i,
  /founding[- ]client/i,
  /founding rate/i,
  /\bseo\b.{0,40}\b(service|offer|sell|consult)/i,
  /\b(service|offer|sell|consult).{0,40}\bseo\b/i,
  /answer engine optimization.{0,40}\b(service|offer|sell)/i,
];

export function replyIsSafe(reply: string): boolean {
  return !BLOCKED.some((pattern) => pattern.test(reply));
}
