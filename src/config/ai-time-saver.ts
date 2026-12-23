import { site } from "@/config/site";

/**
 * Free in-browser estimate of hours everyday AI tools could give back.
 * Shares are deliberately cautious: drafting, reminding, and sorting only.
 * No service prices. Nothing a visitor types is stored or sent.
 */

export const WEEKS_PER_YEAR = 52;
export const MAX_HOURS_PER_WEEK = 40;
export const MAX_HOURLY_VALUE = 2000;

export const aiTimeSaver = {
  path: "/tools/ai-time-saver",
  title: "How much time could AI give back?",
  description:
    "A free, rough estimate of the hours ChatGPT, Claude, Gemini, and Copilot could give back each week for a Danville or Tri-Valley small business. Nothing is stored.",
  eyebrow: "Free calculator · Danville and the Tri-Valley",
  lede: "A rough estimate for a shop, a clinic, a studio, or an office in Danville, Alamo, San Ramon, or the rest of the Tri-Valley. Set the hours you already spend. See a cautious guess for what everyday AI tools could hand back.",
  second:
    "The tools behind this guess are ChatGPT, Claude, Gemini, and Copilot. They draft, remind, and sort. You still read it, check the numbers, and decide what goes out under your name.",
  privacy: "This stays in your browser. Nothing you type is stored, and nothing is sent to me.",
  methodTitle: "The cautious shares this uses",
  methodIntro:
    "Each chore has one share this page is willing to count. It is the part a first draft, a reminder, or a sorted list can take off the week. The rest stays with you. These are rough shares, not a study and not a promise.",
  methodNote: "The note under each slider says what you still do yourself.",
  weeksNote: "A year here is 52 weeks, if a week like this one repeats.",
  hoursTitle: "Hours a week on these chores",
  hoursHint: "Use the slider or type a number, from 0 to 40. Half hours are fine.",
  hourlyLabel: "What is an hour of your time worth?",
  hourlyOptional: "optional",
  hourlyHint:
    "Optional. Used only to turn the saved hours into a dollar figure on this page. Leave it blank if you only want hours.",
  clear: "Clear and start over",
  estimateTitle: "A rough estimate",
  estimateDisclaimer: "A rough estimate. Not a quote, and not a promise.",
  emptyPrompt: "Set a few hours that match your week. The guess updates as you go.",
  heavyWeek:
    "That is more than 80 hours of these chores in one week. The shares stay the same. The guess gets rougher as the week gets unreal.",
  noscript:
    "This calculator runs in your browser. With JavaScript off, the sliders will not update. You can still book a free chat below.",
  cta: {
    title: "Want those hours back for real?",
    body: "Bring the chores that fill your week. I’ll set them up in ChatGPT, Claude, Gemini, or Copilot, for a fixed price, and teach you to fish so you and your staff run it yourselves. That is the AI side of local consulting in Danville and the Tri-Valley.",
    button: "Book a free 20-min chat",
    href: "/#contact",
    note: "Twenty minutes, and no pitch.",
  },
  homeCallout: {
    kicker: "Free calculator",
    body: "A rough guess of the hours ChatGPT, Claude, Gemini, and Copilot could hand back, from the chores already on your week.",
  },
  guideCallout: {
    kicker: "Free calculator",
    body: "Already know which chores eat the week? Put the hours in and see a cautious guess of what comes back.",
  },
  guideLink: "Not sure which tool fits the job? Read the free guide.",
} as const;

export const aiTimeSaverUrl = `${site.canonicalUrl}${aiTimeSaver.path}`;

export const timeSaverChores = [
  {
    id: "emails",
    label: "Emails and replies",
    sharePercent: 25,
    shareLabel: "25%",
    reason:
      "A first draft of the reply. You still read the mail, decide, and send it. A quarter of these hours.",
  },
  {
    id: "scheduling",
    label: "Scheduling and reminders",
    sharePercent: 20,
    shareLabel: "20%",
    reason:
      "Finding a time and writing the reminder. You still confirm, and you still show up. A fifth of these hours.",
  },
  {
    id: "social",
    label: "Social posts and marketing copy",
    sharePercent: 35,
    shareLabel: "35%",
    reason:
      "A first draft of the caption or the special, from work you already did. You still edit it and post it. About a third of these hours.",
  },
  {
    id: "paperwork",
    label: "Quotes, invoices, and paperwork",
    sharePercent: 25,
    shareLabel: "25%",
    reason:
      "A first draft of the quote, or the same lines on the invoice. You still check every number. A quarter of these hours.",
  },
  {
    id: "bookkeeping",
    label: "Bookkeeping admin",
    sharePercent: 15,
    shareLabel: "15%",
    reason:
      "Sorting notes and listing what is missing. The books stay with you or your bookkeeper. The smallest share, on purpose.",
  },
  {
    id: "questions",
    label: "Customer questions",
    sharePercent: 30,
    shareLabel: "30%",
    reason:
      "A first answer to a question you hear every week. You still make sure it is right for that customer. About 30 percent of these hours.",
  },
] as const;

export type TimeSaverChoreId = (typeof timeSaverChores)[number]["id"];
