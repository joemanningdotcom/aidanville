import {
  howItWorks,
  offerById,
  site,
  websiteContactHref,
  websiteOffers,
} from "@/config/site";

/**
 * Chooser page for visitors who already found the site.
 * Prices and package figures are read from site.ts. Do not paste new amounts here.
 */

const quickWin = offerById("quick-win");
const fullSetup = offerById("full-setup");
const care = offerById("care");
const carePlus = offerById("care-plus");
const training = offerById("training");
const tasks = offerById("tasks");
const launch = websiteOffers.launch;
const websiteCare = websiteOffers.care;

function setupFacts(tier: typeof quickWin | typeof fullSetup) {
  if (!("automations" in tier) || !("answersBot" in tier) || !("timeToLive" in tier) || !("handoff" in tier)) {
    throw new Error(`Missing setup facts for ${tier.id}`);
  }
  return tier;
}

const quickWinFacts = setupFacts(quickWin);
const fullSetupFacts = setupFacts(fullSetup);

export const startPage = {
  path: "/start",
  url: `${site.canonicalUrl}/start`,
  crumb: "Which option fits",
  title: "Which AI Danville option fits you?",
  description: `A plain chooser for AI Danville. Website design and launch, ${launch.pricePhrase}. Quick Win, ${quickWin.pricePhrase}. Full Setup, ${fullSetup.pricePhrase}. Care, ${care.pricePhrase}. Not hourly.`,
  eyebrow: "Danville and the Tri-Valley",
  headline: "Which AI Danville option fits you?",
  intro: [
    "If you already found the site, the list of prices can still be a lot. This page is the short version: what sounds like your week, and where to start.",
    "I am Joe. I live in Danville. The published prices are fixed. They are not hourly.",
  ],
  chooserTitle: "If this sounds like you, start here",
  chooserLead: "Pick the closest one. If two fit, start with the website or the stuck tech, then the repeating chores.",
  cards: [
    {
      title: "No site, or a site that is out of date",
      body: `${launch.name} is ${launch.pricePhrase}. ${launch.payment} ${websiteCare.name} is ${websiteCare.pricePhrase}, the recommended default, and still optional.`,
      href: "/websites",
      label: "See the website offer",
    },
    {
      title: "Computers, email, accounts, or Wi-Fi are stuck",
      body: "Tech consulting is for the inbox, the logins, the printer, and the Wi-Fi that drops. We agree a fixed price before any tech work starts. It is not hourly.",
      href: "/tech",
      label: "See tech consulting",
    },
    {
      title: "One or two chores are eating the week",
      body: `${quickWin.name} is ${quickWin.pricePhrase}. ${quickWin.description}`,
      href: `/pricing#${quickWin.id}`,
      label: `See ${quickWin.name}`,
    },
    {
      title: "Customers ask the same questions, and a few chores keep repeating",
      body: `${fullSetup.name} is ${fullSetup.pricePhrase}. ${fullSetup.description}`,
      href: `/pricing#${fullSetup.id}`,
      label: `See ${fullSetup.name}`,
    },
    {
      title: "It is already set up, and you want it kept running",
      body: `${care.name} is ${care.pricePhrase}. ${care.description} ${carePlus.name} is ${carePlus.pricePhrase}. ${carePlus.description} Care is optional. You can stop after setup.`,
      href: `/pricing#${care.id}`,
      label: "See Care and Care Plus",
    },
    {
      title: "Staff need to learn the tools",
      body: `${training.name} is ${training.pricePhrase}. ${training.description} Setup already includes teaching the people who will run it. This session is the longer hands-on version.`,
      href: `/pricing#${training.id}`,
      label: `See ${training.name}`,
    },
  ],
  unsureTitle: "Not sure",
  unsureBody:
    "Book a free 20-minute chat, or ask the assistant on the chat page. Tell me the town and the one thing that keeps coming back.",
  contactHref: "/#contact",
  chatHref: "/chat",
  automationTitle: "What counts as one automation?",
  automationLead:
    "One automation is one repeating job that runs on its own once I set it up. You approve anything that goes out under your name.",
  automationBody:
    "It is not a new app, and it is not a pile of unrelated chores. A trial follow-up is one job. A no-show nudge is another. If the same kind of message goes out every week, that is the kind of job I mean.",
  examplesTitle: "Examples from the work I already describe",
  examples: [
    {
      title: "Trial follow-up",
      body: "Someone books a trial or a first class. A text and an email go out in your words, so the follow-up does not wait for a quiet minute at the desk.",
      href: "/for/gyms",
      source: "Gyms and studios",
    },
    {
      title: "No-show nudge",
      body: "Someone misses a class. A nudge goes out the same week, so the follow-up does not depend on you remembering it between sessions.",
      href: "/for/gyms",
      source: "Gyms and studios",
    },
    {
      title: "Rebooking reminder",
      body: "A reminder at each client’s usual interval, often 5–6 weeks for a cut or color, in your words, before they drift to someone else. You set the interval.",
      href: "/for/salons",
      source: "Salons, barbers, and spas",
    },
    {
      title: "Review reply drafts",
      body: "A new Google review gets a draft in your voice. Nothing posts until you approve it. A complaint waits for you.",
      href: "/for/restaurants",
      source: "Restaurants and cafes",
    },
    {
      title: "Estimate follow-up",
      body: "A few days after an estimate goes out, a polite note. Then one more. It stops when the customer answers.",
      href: "/for/contractors",
      source: "Contractors, remodelers, and trades",
    },
    {
      title: "Missed-call text back",
      body: "When you are with a client and the phone rings, a short text goes out: you saw the call, and when you will ring back. You still make the call.",
      href: "/ai-help/danville",
      source: "Danville AI help",
    },
    {
      title: "Recall reminder",
      body: "Patients who are due for a cleaning, an adjustment, or a follow-up visit get a reminder from the practice’s own system. The note says it is time to book. It does not describe their health.",
      href: "/for/dentists",
      source: "Dentists, chiros, and PT",
    },
  ],
  compareTitle: "Side by side",
  setupCompareTitle: `${quickWin.name} and ${fullSetup.name}`,
  careCompareTitle: `${care.name} and ${carePlus.name}`,
  setupRows: [
    { label: "Price", quickWin: quickWin.pricePhrase, fullSetup: fullSetup.pricePhrase },
    {
      label: "Automations",
      quickWin: quickWinFacts.automations,
      fullSetup: fullSetupFacts.automations,
    },
    {
      label: "Answers bot",
      quickWin: quickWinFacts.answersBot,
      fullSetup: fullSetupFacts.answersBot,
    },
    {
      label: "Time to live",
      quickWin: quickWinFacts.timeToLive,
      fullSetup: fullSetupFacts.timeToLive,
    },
    {
      label: "Handoff",
      quickWin: quickWinFacts.handoff,
      fullSetup: fullSetupFacts.handoff,
    },
  ],
  careRows: [
    { label: "Price", care: care.pricePhrase, carePlus: carePlus.pricePhrase },
    { label: "What’s included", care: care.description, carePlus: carePlus.description },
  ],
  alsoTitle: "Also on the price list",
  also: [
    `${websiteCare.name} is ${websiteCare.pricePhrase}. It is the recommended default after a website launch, and it is still optional. It is separate from AI ${care.name}.`,
    `${tasks.name} is ${tasks.pricePhrase}. ${tasks.description}`,
  ],
  honestTitle: "What I won’t sell you",
  honest: [
    "I do not bill by the hour. Extra work is a new fixed-price add-on. We agree the price before any work starts.",
    "Care is optional. You can stop after setup. Website Care is also optional, and if you cancel it you keep the site files and the domain.",
    "I am not a fit for custom apps or big software builds. The work is a straightforward website, everyday tech, and repeating jobs set up with tools you already use.",
    "I do not sell SEO as a service, and I do not guarantee rankings, traffic, or leads.",
    "A website launch is a site of up to 5 pages. New pages beyond that, an online store, logo design, copywriting from scratch, and paid ads are quoted separately, as a fixed price.",
  ],
  faqs: [
    {
      question: "Which option should I start with?",
      answer:
        "Start with the closest match on this page. No site, or an outdated site, starts with the website. Stuck computers, email, accounts, or Wi-Fi start with tech consulting. One or two repeating chores start with Quick Win. Repeat customer questions plus a few chores start with Full Setup. If it is already set up and you want it kept running, look at Care or Care Plus. If you are not sure, book the free 20-minute chat.",
    },
    {
      question: "What counts as one automation?",
      answer:
        "One automation is one repeating job that runs on its own once it is set up. You approve anything that goes out under your name. A trial follow-up is one job. A no-show nudge is another.",
    },
    {
      question: `What is the difference between ${quickWin.name} and ${fullSetup.name}?`,
      answer: `${quickWin.name} is ${quickWin.pricePhrase}. ${quickWin.description} ${fullSetup.name} is ${fullSetup.pricePhrase}. ${fullSetup.description}`,
    },
    {
      question: `What is the difference between ${care.name} and ${carePlus.name}?`,
      answer: `${care.name} is ${care.pricePhrase}. ${care.description} ${carePlus.name} is ${carePlus.pricePhrase}. ${carePlus.description} Care is optional. You can stop after setup.`,
    },
    {
      question: "Is this billed by the hour?",
      answer: `No. ${launch.name} is ${launch.pricePhrase}. ${quickWin.name} is ${quickWin.pricePhrase}. ${fullSetup.name} is ${fullSetup.pricePhrase}. ${howItWorks.footnote} Tech work that is not on the published list gets a fixed price before anything starts.`,
    },
    {
      question: "What won’t you sell me?",
      answer:
        "I will not bill by the hour, and I will not take on custom apps or big software builds. I do not sell SEO as a service, and I do not guarantee rankings, traffic, or leads.",
    },
  ],
  ctaTitle: "Tell me which one sounds closest",
  ctaBody: "Say the town, and whether this is the website, the tech, or a chore that keeps repeating.",
  websiteContactHref,
} as const;
