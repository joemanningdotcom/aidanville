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
  tagline: "Get your AI freedom",
  description:
    "Get your AI freedom. Joe Manning helps small businesses in Danville, CA get real value from everyday AI tools, and teaches owners and staff to run them themselves.",
  copyrightYear: 2026,
  areaServed: ["Danville", "Alamo", "San Ramon", "Tri-Valley"] as const,
  // TODO(Joe): replace with the real inbox
  email: "hello@aidanville.com",
};

export const nav = [
  { href: "/#what-i-help-with", label: "What I help with" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#about", label: "About" },
  { href: "/tools/ai-time-saver", label: "Time saver" },
  { href: "/#contact", label: "Contact" },
] as const;

export const hero = {
  eyebrow: "Danville, California",
  headline: "Get your AI freedom.",
  subline: "I don’t just set it up. I teach you to fish, so you run it yourself.",
  cta: "Book a free 20-min chat",
  navCta: "Book a chat",
};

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
  title: "What I help with",
  intro: "Everyday AI tools, set up right and taught hands-on, until you don’t need me.",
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

export const howItWorks = {
  id: "how-it-works",
  title: "How it works",
  intro: "Three ways to work together.",
  footnote:
    "Not hourly. We’ll agree the real number before any work starts.",
  // TODO(Joe): confirm prices
  tiers: [
    {
      name: "Setup",
      price: "Starting at $500",
      description:
        "A flat fee to find and automate your 2–3 biggest time-wasters.",
    },
    {
      name: "Monthly care",
      price: "Starting at $200/mo",
      description:
        "A retainer to keep it running, fix what breaks, add one new thing a month, and keep you current: what’s new, what changed, and what’s worth turning on.",
    },
    {
      name: "Team training",
      price: "Ask",
      description: "Hands-on sessions for your staff.",
    },
  ],
};

export function offerTier(name: (typeof howItWorks.tiers)[number]["name"]) {
  const tier = howItWorks.tiers.find((item) => item.name === name);
  if (!tier) {
    throw new Error(`Missing pricing tier: ${name}`);
  }
  return tier;
}

/** Schema.org priceRange. Tracks the Setup tier so the public price has one source. */
export function servicePriceRange(): string {
  return offerTier("Setup").price;
}

export const about = {
  id: "about",
  title: "About",
  paragraphs: [
    "I’m Joe Manning, a Danville dad who helps his neighbors.",
    "If you run a shop, a clinic, a studio, or an office around town, I’ll set up everyday AI tools — ChatGPT, Claude, Gemini, Copilot, AI image generators, and the rest — and teach you and your staff to run them yourselves. I teach you to fish, in plain English, for a flat price.",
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
    "Tell me about the business and what’s eating your time. I’ll reply by email. Twenty minutes, and no pitch.",
  mailtoLead: "Or email",
  submit: "Send",
  sending: "Sending…",
  successTitle: "Got it.",
  successBody: "I’ll write back shortly.",
  privacy: "I read these myself. I won’t add you to a mailing list.",
  fallbackError: "I couldn’t send that just now. Please email me instead.",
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
      placeholder: "The chores that fill your week",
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
