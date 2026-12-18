import type { NichePageContent } from "@/config/niche";
import { offerById, pricingAnswer, publicPriceFloor, site } from "@/config/site";

/**
 * Restaurant and cafe landing page.
 * Service prices are read from site.ts. The example math is labeled and is not a fee.
 */

const quickWin = offerById("quick-win");
const fullSetup = offerById("full-setup");

export const restaurants = {
  path: "/for/restaurants",
  url: `${site.canonicalUrl}/for/restaurants`,
  serviceType: "Restaurant and cafe review and catering follow-up",
  navLabel: "Restaurants & cafes",
  linkLabel: "Busy Kitchen Pack",
  crumb: "Restaurants & cafes",
  title: "Busy Kitchen Pack for restaurants and cafes",
  description: `Answer every review and catering request without staying late. Setup for restaurants and cafes in Danville and the Tri-Valley, ${publicPriceFloor}. Not hourly.`,
  eyebrow: "Restaurants & cafes · Danville and the Tri-Valley",
  headline: "Busy Kitchen Pack",
  pitch: "Answer every review and catering request without staying late.",
  intro: [
    "The dinner rush ends, and the inbox is still there. A review from last night. A note about a rehearsal dinner for 20. The Thursday special that never got posted.",
    "I set those up so a draft is waiting, in the restaurant’s voice, and you approve it before it goes out. I teach you to run it yourself, so closing does not include an hour of typing.",
    "This is for restaurants and cafes in Danville, Alamo, San Ramon, and the rest of the Tri-Valley.",
  ],
  automateTitle: "What waits until after close",
  automateLead: `${fullSetup.name} (${fullSetup.pricePhrase}) covers all three, plus an answers bot for hours, the menu, and whether you take a large party. ${quickWin.name} (${quickWin.pricePhrase}) is any two of them, if you want to start smaller.`,
  automations: [
    {
      title: "Review replies, drafted for you to approve",
      body: "A new Google review gets a draft in your voice. A thank-you for a kind one. A calm, specific reply for a hard one. Nothing posts until you approve it. The kitchen does not need another login to check.",
    },
    {
      title: "Catering and large-party replies",
      body: "An inquiry for a party, a lunch drop-off, or a buyout gets a reply with your menu and your quote template. You still set the price and you still hit send, or you approve a send. The note does not sit until Thursday.",
    },
    {
      title: "The weekly special, posted from one note",
      body: "One note from the kitchen becomes the special on Google, Instagram, and Facebook. Same dish, three places, your words. You approve it once.",
    },
  ],
  botTitle: "The answers bot, on Full Setup",
  botBody: `${fullSetup.name} adds an answers bot for hours, what is on the menu, and whether you can take a large party. A real quote still uses your template, and you still approve it. The bot does not invent a price.`,
  toolsTitle: "Works with what you already use",
  toolsLead:
    "I am not asking you to change how the kitchen runs. This sits next to the inbox, the listing, and the social accounts you already post to.",
  tools: [
    "Google Business Profile",
    "Instagram",
    "Facebook",
    "The inbox you already answer",
    "The reservation book or email you already use",
    "Your menu and your quote template",
  ],
  valueTitle: "The catering note that never got a reply",
  value: [
    "The hours you get back are the replies and the specials you are not writing after the last table. The other half is a catering inquiry that went quiet because nobody answered while the line was out the door.",
    "I will not invent your catering book. The example below is unanswered inquiries times a typical order. It is not a promise those orders land.",
  ],
  exampleMath: {
    title: "Example math: catering notes",
    formula: "Unanswered catering inquiries in a month × your average catering order",
    body: "Say 5 catering inquiries in a month never get a reply, and a typical catering order is $450. 5 × $450 = $2,250 of orders that month that never heard back. Your inbox and your menu will be different. This is example math, not a quote and not a promise those parties book.",
  },
  pricingTitle: "What it costs",
  pricingLead: "The same public prices as every other job. A fixed setup, then Care only if you want it.",
  faqs: [
    {
      question: "What does this actually send?",
      answer:
        "Three jobs, and you approve them. A draft reply to a Google review. A catering or large-party reply that uses your menu and your quote template. The weekly special posted to Google, Instagram, and Facebook from one note.",
    },
    {
      question: "Does a review reply go out on its own?",
      answer:
        "Not unless you say so. The default is a draft waiting for the owner. You can approve a short thank-you to send on its own later, if you want that. A complaint waits for you.",
    },
    {
      question: "What does the answers bot cover?",
      answer: `${fullSetup.name} (${fullSetup.pricePhrase}) adds an answers bot for hours, the menu, and whether you take a large party. It does not invent a catering price. ${quickWin.name} (${quickWin.pricePhrase}) is two of the three jobs and no bot, if you want to start smaller.`,
    },
    {
      question: "Is this billed by the hour?",
      answer: pricingAnswer("No. A restaurant should know the price before we start."),
    },
    {
      question: "Will this book every catering inquiry?",
      answer:
        "No. A same-day reply gives a planner a chance to keep you on the list. How many book depends on your menu and your price. The example math is a way to size the notes that go quiet. It is not a forecast.",
    },
    {
      question: "Is this only for restaurants in Danville?",
      answer:
        "Danville is home. I also set this up for restaurants and cafes in Alamo, San Ramon, and the rest of the Tri-Valley. If you are next door, say the town when you book a chat.",
    },
  ],
  nearbyTitle: "Also around the Tri-Valley",
  nearbyLead:
    "Shops, clinics, and offices have their own pages. The prices are the same. The chores are the ones that fill that kind of week.",
  ctaBody:
    "Bring one thing that waits until after close. The review, the party of 20, or the special that never got posted.",
} as const satisfies NichePageContent;
