import type { NichePageContent } from "@/config/niche";
import { offerById, pricingAnswer, publicPriceFloor, site } from "@/config/site";

/**
 * Dental, chiropractic, and physical therapy landing page.
 * Service prices are read from site.ts. The example math is labeled and is not a fee.
 * No patient health information goes into a general AI tool.
 */

const quickWin = offerById("quick-win");
const fullSetup = offerById("full-setup");

const hipaa =
  "No patient health information goes into general AI tools. Not a name with a diagnosis, not a chart, not a symptom, not an image of an X-ray. We use the practice’s own HIPAA-covered systems, or we stick to workflows that never touch health information: a recall reminder with no clinical detail, a new-patient packet the practice system sends, and after-hours answers limited to hours, insurance plans you accept, and directions. Anything clinical goes to your staff, not into a chat tool.";

export const dentists = {
  path: "/for/dentists",
  url: `${site.canonicalUrl}/for/dentists`,
  serviceType: "Dental, chiropractic, and physical therapy front-desk automation",
  navLabel: "Dentists, chiros & PT",
  linkLabel: "Quiet Front Desk",
  crumb: "Dentists, chiros & PT",
  title: "Quiet Front Desk for dentists, chiros, and physical therapy",
  description: `Fewer phone calls about paperwork, more patients actually coming back on schedule. Front-desk setup for dentists, chiropractors, and physical therapy in Danville and the Tri-Valley, ${publicPriceFloor}. Not hourly. No patient health information in general AI tools.`,
  eyebrow: "Dentists, chiros & PT · Danville and the Tri-Valley",
  headline: "Quiet Front Desk",
  pitch: "Fewer phone calls about paperwork, more patients actually coming back on schedule.",
  intro: [
    "The front desk at a dental office, a chiropractic clinic, or a physical therapy practice spends the day on the same three calls. When is my cleaning due. Did you send the new-patient forms. Are you open, and do you take my insurance.",
    "I set those up so the reminders and the paperwork go out, and the public questions get a plain answer after hours. You and your staff still handle anything about a person’s health. I teach you to run the rest yourselves.",
    "This is for practices in Danville, Alamo, San Ramon, and the rest of the Tri-Valley.",
  ],
  guardrail: {
    title: "A rule before anything else",
    body: hipaa,
  },
  automateTitle: "What the desk stops repeating",
  automateLead: `${fullSetup.name} (${fullSetup.pricePhrase}) covers all three, plus an answers bot that stays on public facts only: hours, insurance plans you accept, and directions. ${quickWin.name} (${quickWin.pricePhrase}) is any two of them, if you want to start smaller. Nothing clinical goes into a general AI tool.`,
  automations: [
    {
      title: "Recall and re-care reminders",
      body: "Patients who are due for a cleaning, an adjustment, or a follow-up visit get a reminder from the practice’s own system. The note says it is time to book. It does not describe their health. You choose who is included.",
    },
    {
      title: "New-patient paperwork, sent and chased",
      body: "The intake packet goes out when someone books, and a nudge follows if it is still blank. The packet lives in the practice’s own system. Staff still review what comes back. A chat tool does not read it.",
    },
    {
      title: "After-hours answers that stay off the chart",
      body: "Hours, which insurance plans you accept, and directions can get a reply when the desk is closed. A question about pain, a tooth, a chart, or a treatment is routed to staff. It is not answered by a general AI tool.",
    },
  ],
  botTitle: "The answers bot, on Full Setup",
  botBody: `${fullSetup.name} adds an answers bot for public questions only: hours, insurance plans you accept, and how to find the office. If the question is clinical, it tells the person a human will answer and routes it to staff. It never sees a chart.`,
  toolsTitle: "Works with what you already use",
  toolsLead:
    "I am not asking you to move the charts. Reminders and paperwork stay in the practice’s own HIPAA-covered system. Public answers use the listing and the phone you already have.",
  tools: [
    "The practice’s own HIPAA-covered system",
    "The reminders that system already sends",
    "Google Business Profile, for public info only",
    "Your phone, for anything a person should answer",
    "Email that never includes health information",
  ],
  valueTitle: "The recall list, named plainly",
  value: [
    "The hours you get back are the phone calls about forms, hours, and insurance. The other half is patients who were due and never heard from you, so the visit never landed on the book.",
    "I will not invent a count for your practice. The example below is overdue recalls times a typical visit. It is not a promise they all book.",
  ],
  exampleMath: {
    title: "Example math: overdue recalls",
    formula: "Overdue recall patients × your average visit value",
    body: "Say 25 patients are overdue for a visit and a typical visit is $180. 25 × $180 = $4,500 of visits sitting on the recall list. Your list and your visit value will be different. This is example math, not a quote and not a promise those patients book.",
  },
  pricingTitle: "What it costs",
  pricingLead: "The same public prices as every other job. A fixed setup, then Care only if you want it.",
  faqs: [
    {
      question: "Will patient information be pasted into an AI chat?",
      answer: hipaa,
    },
    {
      question: "What does this actually send?",
      answer:
        "Three jobs, none of them clinical. A recall reminder with no health detail. A new-patient packet sent and chased inside the practice’s own system. After-hours replies for hours, insurance plans you accept, and directions, with anything clinical routed to staff.",
    },
    {
      question: "Do we have to leave our practice software?",
      answer:
        "No. Recall reminders and intake stay in the practice’s own HIPAA-covered system. Google Business Profile is only for public facts. I am not moving charts into a general AI tool.",
    },
    {
      question: "What does the answers bot cover?",
      answer: `${fullSetup.name} (${fullSetup.pricePhrase}) adds an answers bot for hours, insurance plans you accept, and directions. It routes clinical questions to staff. ${quickWin.name} (${quickWin.pricePhrase}) is two of the three desk jobs and no bot, if you want to start smaller.`,
    },
    {
      question: "Is this billed by the hour?",
      answer: pricingAnswer("No. A practice should know the price before we start."),
    },
    {
      question: "Is this only for dentists in Danville?",
      answer:
        "Danville is home. The same pack is for chiropractors and physical therapy clinics, in Danville, Alamo, San Ramon, and the rest of the Tri-Valley. If you are next door, say the town when you book a chat.",
    },
  ],
  nearbyTitle: "Also around the Tri-Valley",
  nearbyLead:
    "Shops, clinics, and offices have their own pages. The prices are the same. The chores are the ones that fill that kind of week.",
  ctaBody:
    "Bring one thing the desk keeps repeating. The recall list, the blank intake form, or the after-hours question about hours and insurance.",
} as const satisfies NichePageContent;
