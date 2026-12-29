/**
 * Public copy, prices, and launch placeholders for AI Danville.
 *
 * Joe — everything a visitor reads lives in this file.
 * Search for `TODO(Joe)` before the site goes on aidanville.com.
 */

export const site = {
  name: "AI Danville",
  owner: "Joe Manning",
  /** Canonical domain. The first deploy will be a Vercel URL; this stays the public address. */
  domain: "aidanville.com",
  canonicalUrl: "https://aidanville.com",
  tagline: "Websites, tech, and AI for local businesses",
  description:
    "A website you can update by email. Joe Manning in Danville handles the website and your domain, business email, and other everyday tech, at a published fixed price, with no hourly billing. Local tech and AI consulting sit beside it.",
  copyrightYear: 2026,
  areaServed: [
    "Danville",
    "Alamo",
    "San Ramon",
    "Pleasanton",
    "Dublin",
    "Blackhawk",
    "Diablo",
    "Tri-Valley",
  ] as const,
  // TODO(Joe): replace with the real inbox
  email: "hello@aidanville.com",
};

export const nav = [
  { href: "/websites", label: "Websites" },
  { href: "/tech", label: "Tech" },
  { href: "/ai", label: "AI" },
  { href: "/pricing", label: "Pricing" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
] as const;

export const hero = {
  eyebrow: "Danville, Alamo, San Ramon & the Tri-Valley",
  headline: "Local consulting for tech and AI.",
  subline:
    "I help shops, clinics, studios, and offices around here with the computers, accounts, and everyday AI tools that fill the week. I set it up, and I teach you to run it yourself.",
  cta: "Book a free 20-min chat",
  navCta: "Book a chat",
};

export const consulting = {
  id: "consulting",
  title: "Tech and AI consulting",
  intro:
    "The website is the flagship. Tech and AI stay beside it. Tech when the computers, accounts, or tools are in the way. AI when a repeating chore can be set up and handed back to you. Same towns. Same plain English.",
  items: [
    {
      href: "/tech",
      kicker: "Tech consulting",
      title: "Tech consulting for local businesses",
      body: "Email, accounts, Wi-Fi, printers, files, and the software you already pay for. I sort out what is stuck and show you how it works.",
    },
    {
      href: "/ai",
      kicker: "AI consulting",
      title: "AI consulting for local businesses",
      body: "ChatGPT, Claude, Gemini, Copilot, and the rest, set up for the chores that fill your week. You and your staff learn to run them.",
    },
  ],
} as const;

export const helpIconNames = [
  "intro",
  "tools",
  "setup",
  "agents",
  "social",
  "everyday",
  "training",
] as const;

export type HelpIconName = (typeof helpIconNames)[number];

export const whatIHelpWith = {
  id: "what-i-help-with",
  title: "What I help with on the AI side",
  intro: "Everyday AI tools, set up right and taught hands-on, until you don’t need me. Tech consulting is the other half, when the computers and accounts are the problem.",
  items: [
    {
      icon: "intro",
      title: "Intro to AI",
      body: "A hands-on start for you and your staff, built around the work you actually do.",
      examples: "Which tools fit, first prompts, a short staff workshop.",
    },
    {
      icon: "tools",
      title: "Pick the right tools",
      body: "Which of ChatGPT, Claude, Gemini, Copilot, AI image generators and the rest fit your business, which plans to pay for, and what to skip.",
    },
    {
      icon: "setup",
      title: "Set them up properly",
      body: "Accounts, custom instructions, your brand voice, and connecting them to your email, calendar and files.",
    },
    {
      icon: "agents",
      title: "AI agents and agent teams",
      body: "Helpers that handle a repeating job, like answering inquiries or following up on quotes, and teams of them that hand work to each other. You approve anything that goes out under your name.",
    },
    {
      icon: "social",
      title: "Social media",
      body: "A repeatable way to get a week of posts out of work you already did, in your voice, with AI-made images, without an agency.",
    },
    {
      icon: "everyday",
      title: "Everyday wins",
      body: "Emails, quotes, flyers, review replies and meeting notes, done faster with tools you already own.",
    },
    {
      icon: "training",
      title: "Train your team",
      body: "Hands-on sessions plus a one-page prompt cheat sheet for your business, so everyone can use it.",
    },
  ],
} as const satisfies {
  id: string;
  title: string;
  intro: string;
  items: ReadonlyArray<{
    icon: HelpIconName;
    title: string;
    body: string;
    examples?: string;
  }>;
};

/** Public floor. Private rates are not published on this site. */
export const publicPriceFloor = "from $500";

/**
 * Managed website prices. The only place these numbers live.
 * Do not paste $500, $250, or $79 into page copy.
 */
export const websiteOffers = {
  launch: {
    id: "website-launch",
    name: "Website design + launch",
    price: "$500",
    priceNote: "fixed",
    pricePhrase: "$500 fixed",
    payment: "Paid $250 to start the design and $250 at launch.",
    startPrice: "$250",
    launchPrice: "$250",
    amount: 500,
    description:
      "Design and launch for a local business site of up to 5 pages. One design direction, 2 rounds of revisions, a contact form, and a mobile-friendly layout.",
  },
  care: {
    id: "website-care",
    name: "Website Care",
    price: "$79/month",
    priceNote: "recommended, optional",
    pricePhrase: "$79/month",
    amount: 79,
    description:
      "Recommended default, and still optional. Hosting management, domain and SSL watching, security and uptime checks, backups, and minor updates sent by email.",
  },
} as const;

export const websiteContactHref = "/?topic=website#contact";

export type OfferGroup = "setup" | "care" | "optional";

export type OfferBilling = "once" | "month" | "session";

export type Offer = {
  id: "quick-win" | "full-setup" | "care" | "care-plus" | "training" | "tasks";
  group: OfferGroup;
  name: string;
  price: string;
  priceNote?: string;
  /** How the price reads in a sentence: "Quick Win is $500 fixed." */
  pricePhrase: string;
  description: string;
  amount: number;
  billing: OfferBilling;
  automations?: string;
  answersBot?: string;
  timeToLive?: string;
  handoff?: string;
};

export const pricingGroups = [
  { id: "setup", label: "Setup" },
  { id: "care", label: "Care" },
  { id: "optional", label: "Also available" },
] as const satisfies readonly { id: OfferGroup; label: string }[];

export const howItWorks = {
  id: "how-it-works",
  title: "How it works",
  intro: "We name the chores, I set them up, and I teach you to run them. Fixed prices, agreed before we start.",
  footnote:
    "Not hourly. Extra work is a new fixed-price add-on. We’ll agree the price before any work starts.",
  tiers: [
    {
      id: "quick-win",
      group: "setup",
      name: "Quick Win",
      price: "$500",
      priceNote: "fixed",
      pricePhrase: "$500 fixed",
      description: "Two automations, live in 1 week, with a 30-minute handoff.",
      amount: 500,
      billing: "once",
      automations: "Two automations",
      answersBot: "No",
      timeToLive: "1 week",
      handoff: "30-minute handoff",
    },
    {
      id: "full-setup",
      group: "setup",
      name: "Full Setup",
      price: "$900",
      priceNote: "fixed",
      pricePhrase: "$900 fixed",
      description:
        "Three automations plus one answers bot (an FAQ and booking helper), live in 2 weeks, with a 60-minute handoff.",
      amount: 900,
      billing: "once",
      automations: "Three automations",
      answersBot: "Yes. One answers bot, an FAQ and booking helper.",
      timeToLive: "2 weeks",
      handoff: "60-minute handoff",
    },
    {
      id: "care",
      group: "care",
      name: "Care",
      price: "$200/mo",
      pricePhrase: "$200/mo",
      description:
        "Monitoring, fixes, and small tweaks (up to 2 hours), plus a monthly 15-minute check-in.",
      amount: 200,
      billing: "month",
    },
    {
      id: "care-plus",
      group: "care",
      name: "Care Plus",
      price: "$350/mo",
      pricePhrase: "$350/mo",
      description:
        "Everything in Care, plus one new small automation per quarter and priority same-day fixes.",
      amount: 350,
      billing: "month",
    },
    {
      id: "training",
      group: "optional",
      name: "Team training",
      price: "$300",
      priceNote: "per 90-min session",
      pricePhrase: "$300 per 90-min session",
      description: "Optional. On-site, up to 8 people, with a one-page cheat sheet.",
      amount: 300,
      billing: "session",
    },
    {
      id: "tasks",
      group: "optional",
      name: "Talk to your to-do list",
      price: "$150",
      priceNote: "add-on to any setup",
      pricePhrase: "a $150 add-on to any setup",
      description:
        "AI task management. Say a reminder to the AI assistant you already use, and it lands in your task app with the right date.",
      amount: 150,
      billing: "once",
    },
  ],
} as const satisfies {
  id: string;
  title: string;
  intro: string;
  footnote: string;
  tiers: readonly Offer[];
};

export type PriceTier = (typeof howItWorks.tiers)[number];

export function offerById(id: Offer["id"]): PriceTier {
  const tier = howItWorks.tiers.find((item) => item.id === id);
  if (!tier) {
    throw new Error(`Missing offer: ${id}`);
  }
  return tier;
}

export function offerSentence(tier: PriceTier): string {
  return `${tier.name} is ${tier.pricePhrase}. ${tier.description}`;
}

/** Plain-English ladder for FAQ answers. Prices stay in this file. */
export function pricingAnswer(opening: string): string {
  return [
    opening,
    `${websiteOffers.launch.name} is ${websiteOffers.launch.pricePhrase}. ${websiteOffers.launch.payment}`,
    `${websiteOffers.care.name} is ${websiteOffers.care.pricePhrase}. ${websiteOffers.care.description}`,
    ...howItWorks.tiers.map(offerSentence),
    howItWorks.footnote,
  ].join(" ");
}

/** Schema.org priceRange. The public floor, in one place. */
export function servicePriceRange(): string {
  return publicPriceFloor;
}

export const homeFaqs = [
  {
    question: "What does AI Danville do?",
    answer:
      "AI Danville builds a website you can update by email. I am Joe Manning in Danville, and I handle the website and your domain, business email, and other everyday tech, at a published fixed price, with no hourly billing. I also do local consulting for tech and AI.",
  },
  {
    question: "Where do you work?",
    answer:
      "I live in Danville. I work with businesses in Danville, Alamo, San Ramon, and the rest of the Tri-Valley, including Dublin, Pleasanton, and Blackhawk and Diablo. Say the town when you write.",
  },
  {
    question: "Do you only help with AI?",
    answer:
      "No. The flagship is a managed website. I also handle the domain, business email, and other everyday tech around it. AI consulting covers setting up everyday AI tools and teaching people to use them.",
  },
  {
    question: `What does ${websiteOffers.care.price} Website Care cover?`,
    answer: `Website Care is ${websiteOffers.care.pricePhrase}. It is the recommended default, and it is still optional. It covers hosting management, domain and SSL watching, security and uptime checks, backups, and minor updates sent by email. That is up to 30 minutes of small edits a month, handled within 2 business days. Unused time does not roll over.`,
  },
  {
    question: "What if I need more than small edits?",
    answer:
      "Small edits are text, photos, hours, prices, or a new section on an existing page, up to 30 minutes a month on Website Care. A new page beyond 5, an online store, a custom app, or a bigger change is quoted as a fixed price before any work starts.",
  },
  {
    question: "Do I own my domain and site?",
    answer:
      "Yes. The domain is registered in your name and paid by you. The site is yours. If you cancel Website Care, you keep the site files and the domain.",
  },
  {
    question: "What if I cancel Website Care?",
    answer:
      "You keep the site files and the domain. Care is the recommended default, and it is still optional. Canceling it does not take the site or the domain away from you.",
  },
  {
    question: "Can you redo my existing site?",
    answer: `Yes. I can redo an existing site as a new design and launch, ${websiteOffers.launch.pricePhrase}. You send the text, photos, and logo you already have, or I use clearly licensed stock. The same scope limits apply.`,
  },
  {
    question: "How long does a website take?",
    answer:
      "I aim for about 2 weeks once the content is in. That means the text, photos, and logo, or a clear OK to use licensed stock. The clock starts when I have what the pages need.",
  },
  {
    question: "Do you charge by the hour?",
    answer: pricingAnswer(
      "The published website and setup prices are fixed, and they are not hourly. Tech work that is not on that list gets a fixed price before anything starts.",
    ),
  },
  {
    question: "Do I need to be good with computers?",
    answer:
      "If you can send an email, you can learn this. I stay until you can do a normal week without me in the room, and I say it in plain English.",
  },
] as const;

export const about = {
  id: "about",
  title: "About",
  paragraphs: [
    "I’m Joe Manning, a Danville dad who helps his neighbors.",
    "If you run a shop, a clinic, a studio, or an office in Danville, Alamo, San Ramon, or the Tri-Valley, I build a website you can update by email, and I do local consulting for tech and AI. That can be the site, the email that will not send, the accounts nobody can find, or everyday AI tools — ChatGPT, Claude, Gemini, Copilot, AI image generators, and the rest — set up and taught so you and your staff run them yourselves. I teach you to fish, in plain English.",
  ],
  photo: {
    src: "/brand/joe.jpg",
    alt: "Joe Manning",
    caption: "Joe Manning, Danville",
    initials: "JM",
  },
  // TODO(Joe): replace with Ivan’s real words, then set isPlaceholder to false
  testimonial: {
    isPlaceholder: true,
    quote:
      "Placeholder. Ivan — Joe’s first client, from his gym — hasn’t written this yet. His words will go here.",
    name: "Ivan",
    detail: "Joe’s first client, from his gym",
    placeholderLabel: "Placeholder",
  },
};

export const contact = {
  id: "contact",
  title: "Book a free 20-min chat",
  intro:
    "Tell me about the business, the town, and whether it is a website, the tech, the AI, or more than one. I’ll reply by email. Twenty minutes, and no pitch.",
  mailtoLead: "Or email",
  submit: "Send",
  sending: "Sending…",
  successTitle: "Got it.",
  successBody: "I’ll write back shortly.",
  privacy: "I read these myself. I won’t add you to a mailing list.",
  fallbackError: "I couldn’t send that just now. Please email me instead.",
  unsentTitle: "This note hasn’t been sent yet.",
  unsentBody:
    "I didn’t get it. Nothing was delivered. One tap opens it in your email app, already filled in, and you hit send. Or copy the note and paste it into an email to me.",
  unsentOpen: "Open it in my email app",
  unsentCopy: "Copy my note",
  unsentCopied: "Copied.",
  unsentCopyFailed:
    "Copying didn’t work on this browser. Select the note below and copy it.",
  unsentShortened:
    "The email-app link is shorter than your note, because some phones cut off a long message. Copy my note to get every word.",
  unsentAddressLead: "Or write to me at",
  unsentNoteLabel: "Your note, ready to copy",
  fields: {
    name: {
      label: "Name",
      placeholder: "Jordan Lee",
      autoComplete: "name",
    },
    business: {
      label: "Business",
      placeholder: "Your shop or office",
      autoComplete: "organization",
    },
    email: {
      label: "Email",
      placeholder: "you@yourshop.com",
      autoComplete: "email",
    },
    message: {
      label: "What’s eating your time?",
      placeholder: "The website, the tech problem, the chore, or more than one",
      autoComplete: "off",
    },
  },
};

export const thanks = {
  title: "Got it.",
  body: "I’ll write back shortly. If it’s easier, you can email me directly.",
  home: "Back to the front page",
};

export const footer = {
  serving: "Serving Danville, Alamo, San Ramon & the Tri-Valley.",
  areasLabel: "Areas we serve",
};

export const notFoundCopy = {
  title: "That page isn’t here.",
  body: "The link may be old. The front page is.",
  home: "Back to AI Danville",
};
