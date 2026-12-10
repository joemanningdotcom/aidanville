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
  tagline: "AI help for Danville small businesses",
  description:
    "Joe Manning helps small businesses in Danville, CA get their time back. He finds the busywork eating your week and sets up simple AI tools to handle it.",
  copyrightYear: 2026,
  areaServed: ["Danville", "Alamo", "San Ramon", "Tri-Valley"] as const,
  // TODO(Joe): replace with the real inbox
  email: "hello@aidanville.com",
  emailIsPlaceholder: true,
};

export const nav = [
  { href: "/#what-i-fix", label: "What I fix" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
] as const;

export const hero = {
  eyebrow: "Danville, California",
  headline: "AI help for Danville small businesses",
  subline:
    "I’ll find the busywork eating your week and set up simple AI tools to handle it.",
  cta: "Book a free 20-min chat",
  navCta: "Book a chat",
};

export const whatIFix = {
  id: "what-i-fix",
  title: "What I fix",
  intro: "The chores that quietly eat a small business’s week.",
  items: [
    {
      title: "Email replies",
      body: "The questions people ask you every day, drafted in your voice and ready for a quick yes.",
    },
    {
      title: "Scheduling and booking",
      body: "Customers pick a time that works, without the long back-and-forth.",
    },
    {
      title: "Follow-ups",
      body: "Leads and past customers hear from you before they go quiet.",
    },
    {
      title: "Reviews",
      body: "Happy customers get a gentle nudge to say something nice in public.",
    },
    {
      title: "Social posts",
      body: "A week of posts, drafted from work you already did.",
    },
    {
      title: "Invoices",
      body: "Bills go out on time, and a reminder follows if they sit unpaid.",
    },
    {
      title: "FAQs",
      body: "The answers you repeat all day, written once and easy to find.",
    },
  ],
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
        "A retainer to keep it running, fix what breaks, and add one new thing a month.",
    },
    {
      name: "Team training",
      price: "Ask",
      description: "Hands-on sessions for your staff.",
    },
  ],
};

export const about = {
  id: "about",
  title: "About",
  paragraphs: [
    "I’m Joe Manning, a Danville dad who works in AI for a living and helps his neighbors.",
    "If you run a shop, a clinic, a studio, or an office around town, you already know which chores eat the week. I set up simple tools that take those on — in plain English, for a flat price.",
  ],
  // TODO(Joe): replace this block with your photo. Put a file in public/ (for example public/joe.jpg) and set src to "/joe.jpg".
  photo: {
    isPlaceholder: true,
    initials: "JM",
    alt: "Photo placeholder for Joe Manning",
    src: null as string | null,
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
};

export const notFoundCopy = {
  title: "That page isn’t here.",
  body: "The link may be old. The front page is.",
  home: "Back to AI Danville",
};
