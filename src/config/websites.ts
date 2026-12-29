import { site, websiteContactHref, websiteOffers } from "@/config/site";

/**
 * Managed website service page.
 * Prices are read from site.ts. Do not paste dollar amounts into this file.
 */

const launch = websiteOffers.launch;
const care = websiteOffers.care;

export const websitesPage = {
  path: "/websites",
  url: `${site.canonicalUrl}/websites`,
  title: "A website you can update by email",
  description: `A website you can update by email. Joe Manning in Danville handles the website and your domain, business email, and other everyday tech. Design and launch, ${launch.pricePhrase}. Website Care, ${care.pricePhrase}, recommended and optional. No hourly billing.`,
  eyebrow: "Managed websites · Danville and the Tri-Valley",
  headline: "A website you can update by email",
  pitch:
    "You email what you want changed. Joe Manning is the one local person in Danville who handles the website and your domain, business email, and other everyday tech, at a published fixed price, with no hourly billing.",
  contactHref: websiteContactHref,
  demosHref: "/demos",
  demosLabel: "See demo sites",
  intro: [
    "This is for a shop, clinic, studio, trade, or office in Danville, Alamo, San Ramon, and the rest of the Tri-Valley that needs a clear site and does not want to learn a website builder.",
    "You deal with one named person, Joe, who lives in Danville. He designs the site, launches it, and keeps it running. The same person also handles your domain, business email, and the other everyday tech around the site.",
    "When the hours change, or a photo needs to swap, you send an email. You do not log in and hunt for the right box. The published prices are fixed. There is no hourly billing.",
    "Website Care is the recommended default after launch. It is still optional. Tech consulting and AI consulting stay available beside this. Those packages are separate, and their published prices stay the same.",
  ],
  whoTitle: "Who this is for",
  who: [
    "A local business that needs a straightforward site, not a custom app.",
    "An owner who would rather email a change than edit the site themselves.",
    "A business redoing an existing site, if the new site can stay within the launch scope.",
  ],
  includedTitle: "What launch includes",
  included: [
    "A site of up to 5 pages.",
    "One design direction.",
    "2 rounds of revisions.",
    "You supply the text, photos, and logo, or I use clearly licensed stock.",
    "A contact form.",
    "A mobile-friendly layout.",
    "Basic on-page search setup, so each page has a clear title and description.",
    "A link to your Google Business Profile.",
  ],
  careTitle: "What Website Care includes",
  careLead:
    "Website Care is the recommended default after launch. It is still optional.",
  care: [
    "Hosting management.",
    "Domain and SSL watching.",
    "Security and uptime checks.",
    "Backups.",
    "Minor updates sent by email: up to 30 minutes of small edits a month, handled within 2 business days.",
    "Small edits are text, photos, hours, prices, or a new section on an existing page.",
    "Unused time does not roll over.",
  ],
  scopeTitle: "What is outside the launch and Care",
  scopeLead:
    "These are quoted as a fixed price before any work starts. They are not part of the launch fee or the monthly Care.",
  outOfScope: [
    "New pages beyond 5.",
    "E-commerce and online stores.",
    "Booking systems beyond embedding a tool you already use.",
    "Custom apps.",
    "Logo and brand design.",
    "Copywriting from scratch.",
    "Paid ads.",
  ],
  notes: [
    "The domain is registered in your name and paid by you.",
    "I do not guarantee rankings, traffic, or leads.",
    "If you cancel Website Care, you keep the site files and the domain.",
  ],
  processTitle: "How it works",
  steps: [
    {
      title: "Tell me about your business",
      body: "A short note is enough: what you do, the town, and whether you already have a site. We use the free 20-minute chat if that is easier.",
    },
    {
      title: "I design and launch it",
      body: `You send the text, photos, and logo, or I use clearly licensed stock. I design one direction, take 2 rounds of revisions, and launch. I aim for about 2 weeks once the content is in. ${launch.payment}`,
    },
    {
      title: "Email me changes anytime",
      body: `After launch, email the change. Website Care is the recommended default, ${care.pricePhrase}, and it is still optional. Small edits are handled within 2 business days, up to 30 minutes a month.`,
    },
  ],
  pricingTitle: "What it costs",
  pricingLead: `${launch.name} is ${launch.pricePhrase}. ${launch.payment} ${care.name} is ${care.pricePhrase}. It is the recommended default, and it is still optional. Published fixed prices. No hourly billing.`,
  faqs: [
    {
      question: `What does ${care.price} Website Care cover?`,
      answer: `${care.name} is ${care.pricePhrase}. It is the recommended default, and it is still optional. It covers hosting management, domain and SSL watching, security and uptime checks, backups, and minor updates sent by email. Small edits are up to 30 minutes a month, handled within 2 business days. Unused time does not roll over.`,
    },
    {
      question: "What if I need more than small edits?",
      answer:
        "Small edits are text, photos, hours, prices, or a new section on an existing page. A new page beyond 5, an online store, a booking system beyond embedding a tool you already use, a custom app, logo design, copywriting from scratch, or paid ads is quoted as a fixed price before any work starts.",
    },
    {
      question: "Do I own my domain and site?",
      answer:
        "Yes. The domain is registered in your name and paid by you. The site is yours.",
    },
    {
      question: "What if I cancel Website Care?",
      answer:
        "You keep the site files and the domain. Care is the recommended default, and it is still optional. Canceling it does not take the site or the domain away.",
    },
    {
      question: "Can you redo my existing site?",
      answer: `Yes. A redo is the same design and launch, ${launch.pricePhrase}, with the same scope: up to 5 pages, one design direction, and 2 rounds of revisions.`,
    },
    {
      question: "How long does it take?",
      answer:
        "I aim for about 2 weeks once the content is in. The text, photos, and logo need to be ready, or you need to OK licensed stock.",
    },
    {
      question: "Will this get me rankings, traffic, or leads?",
      answer:
        "No. I set up the basics on each page, including a clear title and description, and I link your Google Business Profile. I do not guarantee rankings, traffic, or leads.",
    },
  ],
  ctaTitle: "Tell me about the site",
  ctaBody:
    "Say what the business does, the town, and whether you already have a site. The contact form starts with the website topic filled in.",
} as const;

export const pricingPage = {
  path: "/pricing",
  url: `${site.canonicalUrl}/pricing`,
  title: "Pricing for websites, AI setup, and Care",
  description: `Published prices for AI Danville. Website design and launch, ${launch.pricePhrase}. Website Care, ${care.pricePhrase}. AI setup and Care prices are fixed. Not hourly.`,
  eyebrow: "Danville and the Tri-Valley",
  headline: "Published prices",
  intro:
    "Websites come first. Then the AI setup packages, the AI Care tiers, and training. Every number here is the public price. Nothing on this page is hourly.",
} as const;

export const websiteCta = {
  title: "A website you can update by email",
  body: `Joe in Danville handles the website and your domain, business email, and other everyday tech. Design and launch is ${launch.pricePhrase}. Website Care is ${care.pricePhrase}, the recommended default, and still optional. Published fixed prices. No hourly billing.`,
  pageLabel: "Managed websites",
  contactLabel: "Ask about a website",
} as const;
