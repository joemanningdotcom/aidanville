import type { NichePageContent } from "@/config/niche";
import { offerById, pricingAnswer, publicPriceFloor, site } from "@/config/site";

/**
 * Contractor, remodeler, and trades landing page.
 * Prices are read from site.ts. Do not paste dollar amounts into this file.
 */

const quickWin = offerById("quick-win");
const fullSetup = offerById("full-setup");

export const contractors = {
  path: "/for/contractors",
  url: `${site.canonicalUrl}/for/contractors`,
  serviceType: "Contractor inquiry reply and estimate follow-up",
  navLabel: "Contractors, remodelers & trades",
  linkLabel: "No Estimate Left Behind",
  crumb: "Contractors, remodelers & trades",
  title: "No Estimate Left Behind for contractors",
  description: `Every inquiry gets a reply and every estimate gets a follow-up. For contractors in Danville and the Tri-Valley, ${publicPriceFloor}. Not hourly.`,
  eyebrow: "Contractors, remodelers & trades · Danville and the Tri-Valley",
  headline: "No Estimate Left Behind",
  pitch:
    "Every inquiry gets a reply and every estimate gets a follow-up, even when you’re on a job site.",
  intro: [
    "If you remodel, build, or run a trade, the phone and the inbox do not wait until you are off the ladder. A form comes in. A missed call sits there. An estimate goes out, and then the week gets away from you.",
    "I set up the inquiry reply, the estimate follow-up, and the review ask in your words, and I teach you to run them. You approve anything that goes out under your name.",
    "This is for remodelers, builders, plumbers, electricians, painters, roofers, and landscapers in Danville, Alamo, San Ramon, and the rest of the Tri-Valley.",
  ],
  guardrail: {
    title: "What the answers bot will not do",
    body: "It does not quote prices, promise dates, or give code, permit, or safety advice. A person does that. The bot can say the service area, the hours, the kinds of jobs you take, and what happens next.",
  },
  automateTitle: "What stops sitting until tonight",
  automateLead: `${fullSetup.name} (${fullSetup.pricePhrase}) covers all three, plus an answers bot for service area, hours, kinds of jobs, and what happens next. ${quickWin.name} (${quickWin.pricePhrase}) is any two of them, if you want to start smaller.`,
  automations: [
    {
      title: "Inquiry reply",
      body: "A new form, email, or missed-call message gets a prompt reply in your words. It asks for the town, the kind of job, the timing, and photos. You still decide which jobs to take.",
    },
    {
      title: "Estimate follow-up",
      body: "A few days after an estimate goes out, a polite note. Then one more. It stops when the customer answers. You are not the one remembering to chase it from the job site.",
    },
    {
      title: "A review ask after the job",
      body: "When the job is finished and the customer is happy, one plain ask for a review. Not before the work is done, and not a blast to everyone you have ever quoted.",
    },
  ],
  botTitle: "The answers bot, on Full Setup",
  botBody: `${fullSetup.name} adds an answers bot for the questions people ask before they book a visit: the service area, the hours, the kinds of jobs you take, and what happens next. It does not quote a price, promise a date, or give code, permit, or safety advice. You still decide what is official.`,
  toolsTitle: "Works with what you already use",
  toolsLead:
    "I am not asking you to leave the job app you already pay for. This sits next to it. If your job app already does one of these, we turn that on first instead of paying for a second tool.",
  tools: [
    "Jobber",
    "Housecall Pro",
    "QuickBooks",
    "Google Business Profile",
    "The email and texting tools you already use",
  ],
  valueTitle: "Good fit, or probably not yet",
  value: [
    "A good fit is a week where the same messages go out again and again, and estimates go quiet because nobody has time to chase them.",
    "Probably not yet if you get very few inquiries, if you want custom software built, or if nobody can approve what goes out under the business name.",
  ],
  fitGood:
    "The same messages go out every week, and estimates go quiet because nobody chases them.",
  fitNotYet:
    "You get very few inquiries, you want custom software, or nobody can approve the messages.",
  pricingTitle: "What it costs",
  pricingLead:
    "The same public prices as every other job. A fixed setup, then Care only if you want it. Not hourly.",
  faqs: [
    {
      question: "What does this actually send?",
      answer:
        "It sends three kinds of messages. A reply to a new inquiry that asks for the town, the job, the timing, and photos. A polite follow-up after an estimate, then one more, stopping when the customer answers. A review ask after the job is finished and the customer is happy. You approve anything that goes out under your name.",
    },
    {
      question: "Do I have to change my job software?",
      answer:
        "No. It sits next to Jobber, Housecall Pro, QuickBooks, Google Business Profile, and the email and texting tools you already use. If your job app already does one of these, we turn that on first instead of paying for a second tool.",
    },
    {
      question: "Will the AI quote prices?",
      answer:
        "No. The answers bot does not quote prices, promise dates, or give code, permit, or safety advice. A person does that. The bot can say the service area, the hours, the kinds of jobs you take, and what happens next.",
    },
    {
      question: "What does it cost, and is it hourly?",
      answer: pricingAnswer("No. A contractor should know the price before we start."),
    },
    {
      question: "Is this for a one- or two-person crew?",
      answer:
        "Yes. A one- or two-person crew is a good fit when the same inquiry and estimate messages go out every week. If nobody can approve what goes out, it is probably not yet.",
    },
    {
      question: "Which towns is this for?",
      answer:
        "Danville, Alamo, San Ramon, and the rest of the Tri-Valley, including Dublin, Pleasanton, and Blackhawk and Diablo. Say the town when you book a chat.",
    },
  ],
  nearbyTitle: "Also around the Tri-Valley",
  nearbyLead:
    "Shops, clinics, studios, and offices have their own pages. The prices are the same. The chores are the ones that fill that kind of week.",
  ctaBody:
    "Bring one message you keep meaning to send from the job site. The inquiry reply, the estimate follow-up, or the review after the job.",
} as const satisfies NichePageContent;
