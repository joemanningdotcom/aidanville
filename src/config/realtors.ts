import type { NichePageContent } from "@/config/niche";
import { offerById, pricingAnswer, publicPriceFloor, site } from "@/config/site";

/**
 * Realtor and property-manager landing page.
 * Service prices are read from site.ts. The example math is labeled and is not a fee.
 */

const quickWin = offerById("quick-win");
const fullSetup = offerById("full-setup");

export const realtors = {
  path: "/for/realtors",
  url: `${site.canonicalUrl}/for/realtors`,
  serviceType: "Realtor and property-manager lead follow-up",
  navLabel: "Realtors & property managers",
  linkLabel: "Never Miss a Lead",
  crumb: "Realtors & property managers",
  title: "Never Miss a Lead for realtors and property managers",
  description: `Every lead hears back in minutes, even when you are at a showing. Follow-up setup for realtors and property managers in Danville and the Tri-Valley, ${publicPriceFloor}. Not hourly.`,
  eyebrow: "Realtors & property managers · Danville and the Tri-Valley",
  headline: "Never Miss a Lead",
  pitch: "Every lead hears back in minutes, even when you’re at a showing.",
  intro: [
    "A new lead comes in from Zillow, the form on your site, or a sign-in sheet at an open house. You are in a living room across town. By the time you are back in the car, someone else has already replied.",
    "I set up the first reply and the follow-up, plus drafts for a listing and, if you manage property, a way for tenants to ask a question or report a repair. You still approve anything that goes out under your name. I teach you to run it yourself.",
    "This is for realtors and property managers in Danville, Alamo, San Ramon, and the rest of the Tri-Valley.",
  ],
  automateTitle: "What stops waiting on you",
  automateLead: `${fullSetup.name} (${fullSetup.pricePhrase}) covers all three, plus an answers bot for whether a listing is still active, showing times, and how to ask for a tour. ${quickWin.name} (${quickWin.pricePhrase}) is any two of them, if you want to start smaller.`,
  automations: [
    {
      title: "A first reply and a follow-up for every new lead",
      body: "Zillow, the form on your site, and open-house sign-ins get a first note in minutes, then a short follow-up if they go quiet. The words are yours. You decide what is allowed to send while you are in a showing, and what waits for you to tap approve.",
    },
    {
      title: "Listing and social drafts from notes you already have",
      body: "A few notes and the photos you took become a listing description and a social post, in your voice. You approve the words before they go anywhere. The photos are the ones you took, not a made-up picture of a house.",
    },
    {
      title: "For property managers: tenant questions and repair requests",
      body: "A tenant can ask a common question or send a maintenance request. The note is sorted by urgency, so a leak is not in the same pile as a loose cabinet door. You still decide who gets the call. An emergency still reaches a person.",
    },
  ],
  botTitle: "The answers bot, on Full Setup",
  botBody: `${fullSetup.name} adds an answers bot for the questions that should not wait: is this home still available, when is the next showing, and how do I ask for a tour. It drafts from facts you provide. You still approve what is official.`,
  toolsTitle: "Works with what you already use",
  toolsLead:
    "I am not asking you to move your leads. This sits next to the inbox, the listing sites, and the phone you already answer.",
  tools: [
    "Zillow and the other listing sites you already use",
    "The form on your website",
    "Open-house sign-in sheets",
    "The email and texting tools you already use",
    "Google Business Profile",
    "The photos you already took",
  ],
  valueTitle: "The lead that went cold, named plainly",
  value: [
    "The hours you get back are the first replies you are not typing in the car. The other half is the lead who heard nothing and called the next agent.",
    "I will not invent your close rate. The example below multiplies leads, the share that go cold today, and a typical commission. It is not a forecast of income.",
  ],
  exampleMath: {
    title: "Example math: leads that go cold",
    formula: "Leads in a month × the share that go cold today × your average commission",
    body: "Say 16 new leads come in a month, about 1 in 4 hears nothing until it is too late, and a typical commission on a deal you wanted is $8,000. 16 × 0.25 × $8,000 = $32,000 of possible commission that never got a fast reply. Your lead count, your share that go cold, and your commission will be different. This is example math, not a quote and not a promise of a sale.",
  },
  pricingTitle: "What it costs",
  pricingLead: "The same public prices as every other job. A fixed setup, then Care only if you want it.",
  faqs: [
    {
      question: "What does this actually send?",
      answer:
        "Three jobs. A first reply and a follow-up for leads from Zillow, your site form, and open-house sign-ins. A listing description and a social draft from notes and photos you provide, which you approve. For property managers, a tenant question and a maintenance request sorted by urgency. You approve anything that goes out under your name.",
    },
    {
      question: "Will it reply while I am in a showing?",
      answer:
        "Only the messages you have already approved for that. A first note can go out in minutes. Anything you want to read first waits. You set that line before we turn it on.",
    },
    {
      question: "What does the answers bot cover?",
      answer: `${fullSetup.name} (${fullSetup.pricePhrase}) adds an answers bot for whether a listing is active, showing times, and how to ask for a tour. ${quickWin.name} (${quickWin.pricePhrase}) is two of the three jobs and no bot, if you want to start smaller.`,
    },
    {
      question: "Is this billed by the hour?",
      answer: pricingAnswer("No. You should know the price before we start."),
    },
    {
      question: "Does the example math mean I will make that commission?",
      answer:
        "No. It is leads times the share that go cold today times a typical commission, so you can see the size of the leak. Your numbers will be different. A fast reply is a chance to stay in the conversation. It is not a closed deal.",
    },
    {
      question: "Is this only for agents in Danville?",
      answer:
        "Danville is home. I also set this up for realtors and property managers in Alamo, San Ramon, and the rest of the Tri-Valley. If you are next door, say the town when you book a chat.",
    },
  ],
  nearbyTitle: "Also around the Tri-Valley",
  nearbyLead:
    "Shops, clinics, and offices have their own pages. The prices are the same. The chores are the ones that fill that kind of week.",
  ctaBody:
    "Bring one lead that sat too long, or one tenant request that got lost in the inbox.",
} as const satisfies NichePageContent;
