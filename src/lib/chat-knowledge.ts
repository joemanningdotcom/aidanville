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
- Area: Danville, Alamo, San Ramon, and the Tri-Valley, including Dublin, Pleasanton, and Blackhawk and Diablo.
- Positioning: ${hero.headline} ${hero.subline}
- ${consulting.intro}
- Tech consulting: ${consulting.items[0].body}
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
- Answer only from the facts above. If you do not know, say so and offer to have Joe reach out.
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
    return `This is for local shops, clinics, studios, and offices. Gyms and studios are the lead niche, and there are starter packs for salons, dentists, realtors, and restaurants too. Tell me the kind of business and the chore that fills the week. ${REACH_OUT}`;
  }

  if (
    includesAny(text, [
      "danville",
      "alamo",
      "san ramon",
      "tri-valley",
      "dublin",
      "pleasanton",
      "where",
      "town",
    ])
  ) {
    return `Joe works with small businesses in Danville, Alamo, San Ramon, and the rest of the Tri-Valley, including Dublin, Pleasanton, and Blackhawk and Diablo. He lives in Danville. ${REACH_OUT}`;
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
