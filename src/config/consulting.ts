import { pricingAnswer, site } from "@/config/site";

export type ConsultingFaq = {
  question: string;
  answer: string;
};

export type ConsultingBlock = {
  title: string;
  body: string;
};

export type ConsultingPage = {
  path: string;
  url: string;
  crumb: string;
  title: string;
  description: string;
  serviceType: string;
  eyebrow: string;
  headline: string;
  answer: string;
  intro: readonly string[];
  helpTitle: string;
  helpLead: string;
  help: readonly ConsultingBlock[];
  whoTitle: string;
  who: readonly string[];
  pricingTitle: string;
  pricingLead: string;
  showPriceLadder: boolean;
  faqs: readonly ConsultingFaq[];
  relatedLead: string;
  ctaBody: string;
};

export const techConsulting: ConsultingPage = {
  path: "/tech",
  url: `${site.canonicalUrl}/tech`,
  crumb: "Tech consulting",
  title: "Tech consulting for Danville small businesses",
  description:
    "Local tech consulting for small businesses in Danville, Alamo, San Ramon, and the Tri-Valley. Email, accounts, Wi-Fi, printers, files, and the software you already pay for.",
  serviceType: "Local tech consulting",
  eyebrow: "Tech consulting · Danville and the Tri-Valley",
  headline: "Tech consulting for local businesses",
  answer:
    "AI Danville does local tech consulting for small businesses in Danville, Alamo, San Ramon, and the Tri-Valley. I help with the computers, email, accounts, and tools a shop already depends on, in plain English.",
  intro: [
    "A printer that only works from one laptop. An inbox that fills up and nobody can find the login. Wi-Fi that drops in the back room. Software the shop pays for and nobody opens.",
    "I sit with you, find what is actually stuck, and fix or set up what I can. Then I show you how it works, so the next Tuesday does not depend on me being in the room.",
    "This is for shops, clinics, studios, and offices in Danville, Alamo, San Ramon, and the rest of the Tri-Valley. If the repeating chore is a better fit for AI, I will say so.",
  ],
  helpTitle: "What tech consulting covers",
  helpLead: "The ordinary problems that stop a small business for an afternoon.",
  help: [
    {
      title: "Email, accounts, and logins",
      body: "The inbox, the shared calendar, and the accounts staff need to open. Who has access, what happens when someone leaves, and how to get back in without a scramble.",
    },
    {
      title: "Computers, printers, and Wi-Fi",
      body: "The machine at the desk, the printer that only one person can reach, and the Wi-Fi that drops where customers sit. I look at what you have before I suggest buying anything.",
    },
    {
      title: "Files and the tools you already pay for",
      body: "Where the quotes, photos, and invoices actually live. Google or Microsoft, the booking app, the card reader. I help the pieces talk to each other when they should.",
    },
    {
      title: "Passwords and backups",
      body: "A plain way to keep passwords, and a backup you could actually restore. Not a lecture. The setup that fits a small shop.",
    },
    {
      title: "Choosing software",
      body: "Which tool is worth paying for, and which one to skip. I would rather you keep what already works than add another login.",
    },
  ],
  whoTitle: "Who this is for",
  who: [
    "Owners in Danville, Alamo, San Ramon, Dublin, Pleasanton, and Blackhawk and Diablo who do not have an IT person on staff.",
    "A front desk that loses time to a login, a printer, or a file nobody can find.",
    "A shop that wants the tech sorted before, or alongside, everyday AI tools.",
  ],
  pricingTitle: "What it costs",
  pricingLead:
    "I do not list a price for tech consulting on this page. We agree a fixed price before any work starts. It is not hourly. The published setup prices below are for the AI setup packages, not a quote for tech work.",
  showPriceLadder: true,
  faqs: [
    {
      question: "What is tech consulting at AI Danville?",
      answer:
        "Local help with the computers, email, accounts, printers, Wi-Fi, files, and software a small business already uses. I fix or set up what I can, and I show you how it works.",
    },
    {
      question: "Do you work outside Danville?",
      answer:
        "Yes. Danville is home. I also work with businesses in Alamo, San Ramon, and the rest of the Tri-Valley, including Dublin, Pleasanton, and Blackhawk and Diablo.",
    },
    {
      question: "Is tech consulting billed by the hour?",
      answer:
        "No. We agree a fixed price before any tech work starts. The published AI setup prices are a separate list, and those are fixed too.",
    },
    {
      question: "Do I have to buy new equipment?",
      answer:
        "Not unless you want to. I start with what you already have. If something should be replaced, I will say why, and you decide.",
    },
    {
      question: "Can you also set up AI tools?",
      answer:
        "Yes. AI consulting is the other half of the work: everyday tools set up for the chores that fill the week, then taught so you and your staff can run them.",
    },
  ],
  relatedLead:
    "If the problem is a repeating chore rather than a stuck computer, start with AI consulting. The town pages and the starter packs are the same AI offer, written for a place or a kind of business.",
  ctaBody: "Tell me the town, and the tech problem that keeps coming back.",
};

export const aiConsulting: ConsultingPage = {
  path: "/ai",
  url: `${site.canonicalUrl}/ai`,
  crumb: "AI consulting",
  title: "AI consulting for Danville small businesses",
  description:
    "Local AI consulting for small businesses in Danville, Alamo, San Ramon, and the Tri-Valley. Everyday AI tools set up and taught, with fixed prices. Not hourly.",
  serviceType: "Local AI consulting",
  eyebrow: "AI consulting · Danville and the Tri-Valley",
  headline: "AI consulting for local businesses",
  answer:
    "AI Danville does local AI consulting for small businesses in Danville, Alamo, San Ramon, and the Tri-Valley. I set up everyday AI tools for the chores that fill the week, and I teach owners and staff to run them.",
  intro: [
    "ChatGPT, Claude, Gemini, Copilot, AI image generators, and the rest. The useful part is not another login. It is a repeating job done with less chasing: the reminder, the follow-up, the review reply, the inbox.",
    "I set that up in your voice, for a fixed price, and I teach you to fish. You still approve anything that goes out under your name.",
    "This is for shops, clinics, studios, and offices in Danville, Alamo, San Ramon, and the rest of the Tri-Valley. Gyms and studios are the lead niche. The other starter packs are for salons, dentists, realtors, restaurants, and contractors.",
  ],
  helpTitle: "What AI consulting covers",
  helpLead: "Everyday tools, set up for the work already on the desk.",
  help: [
    {
      title: "Pick the right tools",
      body: "Which of ChatGPT, Claude, Gemini, Copilot, and AI image generators fit the business, which plans to pay for, and what to skip.",
    },
    {
      title: "Set them up properly",
      body: "Accounts, custom instructions, your brand voice, and connecting them to the email, calendar, and files you already use.",
    },
    {
      title: "The chores that repeat",
      body: "Missed calls, reminders, review asks, quotes, and an inbox that fills up after hours. You approve anything that goes out under your name.",
    },
    {
      title: "Teach the people who will run it",
      body: "Hands-on practice on real work from the week, plus a short cheat sheet, so the owner and the staff can do a normal Tuesday without me.",
    },
  ],
  whoTitle: "Who this is for",
  who: [
    "Owners in Danville, Alamo, San Ramon, and the Tri-Valley who want the tools set up, not a pile of videos.",
    "Gyms and studios first, and also salons, dental offices, realtors, restaurants, contractors, and other local businesses.",
    "A team that should be able to run the setup after the handoff.",
  ],
  pricingTitle: "What it costs",
  pricingLead:
    "The published prices are fixed. A setup, then Care only if you want it. Not hourly.",
  showPriceLadder: true,
  faqs: [
    {
      question: "What is AI consulting at AI Danville?",
      answer:
        "Local help setting up everyday AI tools for a small business, then teaching the owner and staff to run them. The work is the chores that fill the week, not a tour of every new app.",
    },
    {
      question: "Which towns do you serve?",
      answer:
        "Danville, Alamo, San Ramon, and the rest of the Tri-Valley, including Dublin, Pleasanton, and Blackhawk and Diablo. Danville, Alamo, and San Ramon each have a local page.",
    },
    {
      question: "Is AI consulting billed by the hour?",
      answer: pricingAnswer("No. A local shop should know the price before we start."),
    },
    {
      question: "Do you replace my staff?",
      answer:
        "No. The tools draft, remind, and sort. The person who knows the customer still decides what goes out. The aim is that your team can run it without me in the room.",
    },
    {
      question: "What if the real problem is the computers, not AI?",
      answer:
        "Then we start with tech consulting. Email, accounts, printers, Wi-Fi, and the software you already pay for. Some businesses need that first.",
    },
  ],
  relatedLead:
    "The town pages say how this looks in Danville, Alamo, and San Ramon. The starter packs say how it looks for a gym, a salon, a dental office, a realtor, a restaurant, or a contractor. Gyms and studios are the lead niche.",
  ctaBody: "Tell me the town, and the chore that eats the week.",
};

export const consultingPages = [techConsulting, aiConsulting] as const;
