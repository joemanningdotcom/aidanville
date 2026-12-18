import type { NichePageContent } from "@/config/niche";
import { offerById, pricingAnswer, publicPriceFloor, site } from "@/config/site";

/**
 * Gym and studio landing page.
 * Prices are read from site.ts. Do not paste dollar amounts into this file.
 */

const quickWin = offerById("quick-win");
const fullSetup = offerById("full-setup");

export const gyms = {
  path: "/for/gyms",
  url: `${site.canonicalUrl}/for/gyms`,
  serviceType: "Gym and studio front-desk automation",
  navLabel: "Gyms & studios",
  linkLabel: "Front desk on autopilot",
  crumb: "Gyms & studios",
  title: "Front desk on autopilot for gyms and studios",
  description: `Every trial gets a follow-up and every no-show gets a nudge. Gym and studio front-desk setup in Danville and the Tri-Valley, ${publicPriceFloor}. Not hourly.`,
  eyebrow: "Gyms & studios · Danville and the Tri-Valley",
  headline: "Front desk on autopilot",
  pitch:
    "Every trial gets a follow-up and every no-show gets a nudge, without you remembering to send it.",
  intro: [
    "If you run a gym or a studio, the front desk disappears into follow-up. A trial signs up and nobody writes. Someone misses a class. A member who liked the third visit is never asked for a review.",
    "I set that up with everyday AI tools and teach you to run it yourself. You still approve anything that goes out under your name. I teach you to fish, so the desk can do a normal week without me.",
    "A gym owner in Danville was my first client. The same help is for studios in Alamo, San Ramon, and the rest of the Tri-Valley.",
  ],
  automateTitle: "What the desk stops chasing",
  automateLead: `${fullSetup.name} (${fullSetup.pricePhrase}) covers all three, plus an answers bot for hours, pricing, and the class schedule. ${quickWin.name} (${quickWin.pricePhrase}) is any two of them, if you want to start smaller.`,
  automations: [
    {
      title: "Trial and class sign-up follow-up",
      body: "Someone books a trial or a first class. A text and an email go out in your words, so the follow-up does not wait for a quiet minute at the desk.",
    },
    {
      title: "No-show and lapsed-member win-back",
      body: "A missed class gets a nudge. A membership that has gone quiet gets a note. You choose who is included, and you still read what goes out under your name.",
    },
    {
      title: "A review ask after the third visit",
      body: "After a member’s third visit, one plain request for a review. Not on day one, and not a blast to the whole list.",
    },
  ],
  botTitle: "The answers bot, on Full Setup",
  botBody: `${fullSetup.name} adds an answers bot for the questions the desk hears all day: hours, pricing, and the class schedule. It drafts. You still decide what is official.`,
  toolsTitle: "Works with what you already use",
  toolsLead:
    "I am not asking you to move your members. This sits next to the booking system, the card reader, and the inbox you already pay for.",
  tools: [
    "Mindbody",
    "Wodify",
    "Glofox",
    "Square",
    "Google Business Profile",
    "The email and texting tools you already use",
  ],
  valueTitle: "Hours back, and members who get a nudge",
  value: [
    "The hours are the follow-ups you are not typing between classes. On a busy desk, trial notes, no-show nudges, and review asks are often a few hours a week. When those go out on their own, that time stays with the people in the room.",
    "The other half is members. A trial who hears from you, and a no-show who gets a nudge the same week, has a reason to come back. How many do depends on your members and your offer. A gym owner in Danville was the first client, and I am not going to turn that into a made-up score.",
  ],
  pricingTitle: "What it costs",
  pricingLead:
    "The same public prices as every other job. A fixed setup, then Care only if you want it.",
  faqs: [
    {
      question: "What does this actually send?",
      answer:
        "Three jobs. A text and an email after a trial or class sign-up. A nudge for a no-show, and a note when a membership has gone quiet. A review ask after a member’s third visit. You approve anything that goes out under your name.",
    },
    {
      question: "Do I have to leave Mindbody, Wodify, or Glofox?",
      answer:
        "No. It works with Mindbody, Wodify, Glofox, Square, Google Business Profile, and the email and texting tools you already use. Your member list stays where it is.",
    },
    {
      question: "What does the answers bot cover?",
      answer: `${fullSetup.name} (${fullSetup.pricePhrase}) adds an answers bot for hours, pricing, and the class schedule, on top of the three follow-ups. ${quickWin.name} (${quickWin.pricePhrase}) is two of those follow-ups and no bot, if you want to start smaller.`,
    },
    {
      question: "Is this billed by the hour?",
      answer: pricingAnswer("No. A gym should know the price before we start."),
    },
    {
      question: "How much time does this give back, and will it win members back?",
      answer:
        "The time you get back is the follow-up you are not typing between classes. On a busy desk that is often a few hours a week. A trial who hears from you, and a no-show who gets a nudge, has a chance to come back. How many do depends on your members and your offer. I will not invent a count for that.",
    },
    {
      question: "Is this only for gyms in Danville?",
      answer:
        "Danville is home, and a gym owner here was the first client. I also set this up for studios in Alamo, San Ramon, and the rest of the Tri-Valley. If you are next door, say the town when you book a chat.",
    },
  ],
  nearbyTitle: "Also around the Tri-Valley",
  nearbyLead:
    "Shops, clinics, and offices have their own pages. The prices are the same. The chores are the ones that fill that kind of week.",
  ctaBody:
    "Bring one thing the desk keeps meaning to send. The trial follow-up, the no-show, or the review after the third visit.",
} as const satisfies NichePageContent;
