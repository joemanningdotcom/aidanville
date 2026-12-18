import type { NichePageContent } from "@/config/niche";
import { offerById, pricingAnswer, publicPriceFloor, site } from "@/config/site";

/**
 * Salon, barber, and spa landing page.
 * Service prices are read from site.ts. The example math is labeled and is not a fee.
 */

const quickWin = offerById("quick-win");
const fullSetup = offerById("full-setup");

export const salons = {
  path: "/for/salons",
  url: `${site.canonicalUrl}/for/salons`,
  serviceType: "Salon, barber, and spa rebooking automation",
  navLabel: "Salons, barbers & spas",
  linkLabel: "Fuller Chair",
  crumb: "Salons, barbers & spas",
  title: "Fuller Chair for salons, barbers, and spas",
  description: `Clients get reminded to rebook before they drift to someone else. Salon, barber, and spa setup in Danville and the Tri-Valley, ${publicPriceFloor}. Not hourly.`,
  eyebrow: "Salons, barbers & spas · Danville and the Tri-Valley",
  headline: "Fuller Chair",
  pitch: "Clients get reminded to rebook before they drift to someone else.",
  intro: [
    "A good haircut, a color, a facial. Then six weeks go by and the client books whoever texted them. The chair was already empty before anyone at the desk noticed.",
    "I set up the reminders, the fill-in list, and the review ask with the booking tools you already use, and I teach you and the desk to run them. You still approve anything that goes out under the salon’s name.",
    "This is for salons, barbers, and spas in Danville, Alamo, San Ramon, and the rest of the Tri-Valley. I teach you to fish, so a normal week does not depend on me remembering your book.",
  ],
  automateTitle: "What the book stops losing",
  automateLead: `${fullSetup.name} (${fullSetup.pricePhrase}) covers all three, plus an answers bot for hours, the service menu, and how to book. ${quickWin.name} (${quickWin.pricePhrase}) is any two of them, if you want to start smaller.`,
  automations: [
    {
      title: "Rebooking reminders at each client’s usual interval",
      body: "Most color and cut clients come back in about 5–6 weeks. Some come sooner, some later. The reminder uses that client’s own gap, in your words, before they drift to someone else. You set the interval. You can turn it off for anyone who asked not to be nudged.",
    },
    {
      title: "A fill list for last-minute cancellations",
      body: "When a chair opens today or tomorrow, a short note goes to clients who already asked for an earlier time. It is a list people join, not a blast to the whole book.",
    },
    {
      title: "A Google review request after the visit",
      body: "After the appointment, one plain request for a Google review. Not at the door while they are paying, and not a second ask the next morning.",
    },
  ],
  botTitle: "The answers bot, on Full Setup",
  botBody: `${fullSetup.name} adds an answers bot for the questions the desk hears while someone is in the chair: hours, what a service includes, and how to book. It drafts. You still decide what is official.`,
  toolsTitle: "Works with what you already use",
  toolsLead:
    "I am not asking you to move the book. This sits next to the scheduler and the Google listing you already have.",
  tools: [
    "Vagaro",
    "Square Appointments",
    "Boulevard",
    "GlossGenius",
    "Google Business Profile",
    "The email and texting tools you already use",
  ],
  valueTitle: "The empty chair, named plainly",
  value: [
    "The hours you get back are the reminders you are not typing between clients. The money question is the chair that sat open because nobody was asked to rebook.",
    "I will not invent a count for your book. The example below is a way to multiply your own two numbers. It is not a promise those slots fill.",
  ],
  exampleMath: {
    title: "Example math: empty slots",
    formula: "Empty slots in a week × your average ticket",
    body: "Say 4 slots sit empty in a week and a typical ticket is $85. 4 × $85 = $340 of visits that week that never got a reminder. Your slots and your ticket will be different. Plug in your own two numbers. This is example math, not a quote and not a promise those chairs fill.",
  },
  pricingTitle: "What it costs",
  pricingLead: "The same public prices as every other job. A fixed setup, then Care only if you want it.",
  faqs: [
    {
      question: "What does this actually send?",
      answer:
        "Three jobs. A rebooking reminder at each client’s usual interval, often 5–6 weeks for a cut or color. A note to the fill list when a chair opens at the last minute. One Google review request after the visit. You approve anything that goes out under the salon’s name.",
    },
    {
      question: "Do I have to leave Vagaro, Square, Boulevard, or GlossGenius?",
      answer:
        "No. It works with Vagaro, Square Appointments, Boulevard, GlossGenius, Google Business Profile, and the email and texting tools you already use. The book stays where it is.",
    },
    {
      question: "What does the answers bot cover?",
      answer: `${fullSetup.name} (${fullSetup.pricePhrase}) adds an answers bot for hours, the service menu, and how to book, on top of the three reminders. ${quickWin.name} (${quickWin.pricePhrase}) is two of those reminders and no bot, if you want to start smaller.`,
    },
    {
      question: "Is this billed by the hour?",
      answer: pricingAnswer("No. A salon should know the price before we start."),
    },
    {
      question: "Will this fill every empty chair?",
      answer:
        "No. A reminder gives a regular a chance to rebook before they book someone else. How many come back depends on your clients and your work. The example math on this page is a way to size the leak. It is not a forecast.",
    },
    {
      question: "Is this only for salons in Danville?",
      answer:
        "Danville is home. I also set this up for barbers and spas in Alamo, San Ramon, and the rest of the Tri-Valley. If you are next door, say the town when you book a chat.",
    },
  ],
  nearbyTitle: "Also around the Tri-Valley",
  nearbyLead:
    "Shops, clinics, and offices have their own pages. The prices are the same. The chores are the ones that fill that kind of week.",
  ctaBody:
    "Bring one thing the desk keeps meaning to send. The six-week reminder, the cancellation, or the review after the visit.",
} as const satisfies NichePageContent;
