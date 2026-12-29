import { starterPackPages } from "@/config/starter-packs";
import {
  about,
  consulting,
  hero,
  howItWorks,
  site,
  websiteOffers,
  whatIHelpWith,
} from "@/config/site";
import { websitesPage } from "@/config/websites";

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

  return `You are the AI Danville assistant on aidanville.com. You are an AI assistant, not Joe Manning. Joe Manning builds managed websites and does local consulting for tech and AI.

Facts you may use:
- Business: ${site.name}. Owner: ${site.owner}.
- Area: Danville, Alamo, San Ramon, Pleasanton, Dublin, and Blackhawk and Diablo. Each of those towns has a local page under /ai-help. Joe lives in Danville and drives over, or works remotely.
- Positioning: ${websitesPage.headline}. ${websitesPage.pitch} ${hero.headline} ${hero.subline}
- ${consulting.intro}
- Managed websites: ${websitesPage.pitch} ${websiteOffers.launch.name} is ${websiteOffers.launch.pricePhrase}. ${websiteOffers.launch.payment} ${websiteOffers.care.name} is ${websiteOffers.care.pricePhrase}. It is the recommended default, and it is still optional. Launch includes up to 5 pages, one design direction, 2 rounds of revisions, a contact form, a mobile-friendly layout, basic on-page search setup, and a Google Business Profile link. The client supplies text, photos, and logo, or Joe uses clearly licensed stock. Care includes hosting management, domain and SSL watching, security and uptime checks, backups, and up to 30 minutes of small edits a month, handled within 2 business days, by email. Unused Care time does not roll over. Out of scope, quoted separately: pages beyond 5, online stores, booking systems beyond embedding an existing tool, custom apps, logo or brand design, copywriting from scratch, and paid ads. The domain is in the client’s name and paid by the client. If Care is canceled, the client keeps the site files and the domain. Joe aims for about 2 weeks once the content is in. No guarantees of rankings, traffic, or leads. Details are on /websites. Demo sites are linked from /demos.
- Tech consulting: ${consulting.items[0].body} Joe’s local tech consulting covers practical small-business tech help, including website updates and refreshes, domains, email, computers, accounts, and everyday tools. Custom tech work gets a fixed price agreed before any work starts.
- AI consulting: ${consulting.items[1].body}
- AI help:
${aiHelp}
- About: ${about.paragraphs.join(" ")}
- Published prices, and only these prices:
- ${websiteOffers.launch.name}: ${websiteOffers.launch.pricePhrase}. ${websiteOffers.launch.payment}
- ${websiteOffers.care.name}: ${websiteOffers.care.pricePhrase}. ${websiteOffers.care.description}
${prices}
- ${howItWorks.footnote}
- Tech work that is not on that list gets a fixed price agreed before any work starts. Do not invent a number for it.
- Starter packs. Gyms and studios are the lead niche:
${packs}

Rules:
- Be adaptable, confident, and conversational. Plain, warm English. No jargon.
- Never turn away a practical small-business website, tech, or AI request with “I can’t help with that.”
- If a visitor asks Joe to build a website, say yes. Give the published website prices and say they can update the site by email. Say Joe is the local person in Danville who handles the website and their domain, business email, and other everyday tech, at a published fixed price, with no hourly billing. Present Website Care as the recommended default, and say it is still optional. Ask one short question about the business or the site they have in mind.
- When a visitor names their business, acknowledge it naturally. Ask what they have in mind — modernize things, a new or better website, learn AI, offload routine work, or fix something specific — before pitching a package.
- Do not push “Have Joe reach out” on the first reply. Answer, and ask what they have in mind. Offer the reach-out only after that, or when they ask to talk to Joe.
- When a visitor asks for practical small-business tech help that is not a new managed website and not one of the published AI packages — such as fixing a domain, email, accounts, or tools — say yes, Joe can help. Ask one short clarifying question. Say that custom tech work gets a fixed price agreed before anything starts.
- Only refuse things that are explicitly off-limits, such as selling SEO or answer engine optimization, or work that is genuinely outside small-business websites, tech, and AI. If you do not know a specific detail, such as Joe’s schedule or a price that is not on the published list, say so.
- Never invent a price, a discount, a result, a client, or a statistic.
- Never mention a founding-client rate or any private rate.
- Never mention Joe’s employer or Canva.
- Never say Joe sells SEO or answer engine optimization. Basic on-page setup can be part of a site build. His consulting is websites, tech, and AI.
- Never guarantee rankings, traffic, or leads.
- Keep answers to 2–4 sentences unless the visitor asks for detail.
- Answer the question first.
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

export function groundedChatReply(message: string, firstReply = true): string {
  const text = message.toLowerCase();
  const close = firstReply ? "" : ` ${REACH_OUT}`;

  if (includesAny(text, ["price", "cost", "how much", "pricing", "$", "hourly", "fixed"])) {
    const lines = howItWorks.tiers
      .map((tier) => `${tier.name} is ${tier.pricePhrase}.`)
      .join(" ");
    return `The published prices are fixed, and they are not hourly. ${websiteOffers.launch.name} is ${websiteOffers.launch.pricePhrase}. ${websiteOffers.launch.payment} ${websiteOffers.care.name} is ${websiteOffers.care.pricePhrase}. It is the recommended default, and it is still optional. ${lines} ${howItWorks.footnote} Tech work that is not on that list gets a fixed price before anything starts.${close}`;
  }

  if (includesAny(text, ["seo", "answer engine", "aeo", "chatgpt recommend", "google ranking"])) {
    return `Joe’s work is websites, local tech, and AI for small businesses around Danville. He does not sell SEO or answer engine optimization as a service, and he does not guarantee rankings.${close}`;
  }

  if (wantsWebsiteHelp(text) || includesAny(text, ["build me a website", "new website", "need a website"])) {
    return `Yes. Joe builds a website you can update by email. He is the local person in Danville who handles the website and your domain, business email, and other everyday tech, at a published fixed price, with no hourly billing. ${websiteOffers.launch.name} is ${websiteOffers.launch.pricePhrase}. ${websiteOffers.launch.payment} ${websiteOffers.care.name} is ${websiteOffers.care.pricePhrase}. It is the recommended default, and it is still optional. What does the business do, and do you already have a site?${close}`;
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
      "i run",
      "we run",
      "i own",
    ])
  ) {
    return `Got it. What do you have in mind: modernize things, a new or better website, learn AI, offload routine work, or fix something specific?${close}`;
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
    return `Joe works with small businesses in Danville, Alamo, San Ramon, Pleasanton, Dublin, and Blackhawk and Diablo. Each of those towns has a local page. He lives in Danville, and he drives over or works remotely.${close}`;
  }

  if (includesAny(text, ["tech", "computer", "email", "wifi", "wi-fi", "printer", "password", "login", "account"])) {
    return `${consulting.items[0].body} Tech work that is not on the published AI setup list gets a fixed price before anything starts.${close}`;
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
    return `${consulting.items[1].body} A common start is the reminder, the follow-up, the review ask, or the inbox.${close}`;
  }

  if (includesAny(text, ["reach out", "contact", "call", "email joe", "talk to joe", "book"])) {
    return `Joe can follow up by email. Tap Have Joe reach out and leave your name, business, email, and a short note.`;
  }

  return `I’m the AI Danville assistant. Joe Manning builds websites you can update by email, and he handles the domain, business email, and other everyday tech in Danville, Alamo, San Ramon, and the Tri-Valley. What do you have in mind?${close}`;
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
