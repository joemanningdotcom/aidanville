import { townNicheLink } from "@/config/starter-packs";
import { pricingAnswer, site } from "@/config/site";

/**
 * Local landing pages for nearby towns.
 * Prices are read from site.ts at load. Do not paste dollar amounts into this file.
 */

export type AiHelpFaq = {
  question: string;
  answer: string;
};

export type AiHelpBlock = {
  title: string;
  body: string;
};

export type AiHelpTown = {
  slug: "danville" | "alamo" | "san-ramon" | "pleasanton" | "dublin" | "blackhawk";
  name: string;
  path: string;
  title: string;
  description: string;
  eyebrow: string;
  intro: readonly string[];
  summary: string;
  automations: readonly AiHelpBlock[];
  howLead: string;
  steps: readonly AiHelpBlock[];
  pricingLead: string;
  faqs: readonly AiHelpFaq[];
  nearbyLead: string;
  ctaBody: string;
  relatedLead: string;
  areaServed: readonly string[];
  niche?: {
    before: string;
    href: string;
    label: string;
    after: string;
  };
};

export const aiHelpSections = {
  automate: "What we typically automate",
  how: "How it works",
  pricing: "What it costs",
  faq: "Common questions",
  nearby: "Nearby",
  before: "Before you book",
  towns: "Pick a town",
  also: "Same help in every town",
  crumb: "AI help",
  home: "Home",
} as const;

export function aiHelpUrl(path: string): string {
  return `${site.canonicalUrl}${path}`;
}

export const aiHelpHub = {
  path: "/ai-help",
  title: "AI consulting for small businesses in the Tri-Valley",
  description:
    "Local AI consulting for Danville, Pleasanton, Dublin, Blackhawk, Diablo, and nearby towns. Fixed-price setup for the chores that fill the week. Not hourly.",
  eyebrow: "Danville and the nearby Tri-Valley towns",
  intro: [
    "If you run a small business in Danville, Alamo, San Ramon, Pleasanton, Dublin, or Blackhawk and Diablo, I do local AI consulting: everyday AI tools for the chores that fill the week, set up and taught so you can run them yourself. Tech consulting is the other half, when the computers and accounts are the problem.",
    "The price is fixed before any work starts. It is not an hourly bill. I live in Danville. For the other towns I drive over, or we work on a video call. Tell me the town when you write.",
  ],
  townsLead: "Each page is written for the businesses that actually operate there.",
  also: "The help is the same in every town on this page. You and I name the two or three chores that eat the week, I set them up, and you learn to run them. Say the town when you book a chat.",
  pricingLead: "The public prices are the same in every town I serve.",
  ctaBody: "Say which town you are in, and which chore eats the week.",
  relatedLead:
    "Two free pages, if you want to look before you write: a cautious hour estimate, and a plain comparison of the everyday tools.",
  areaServed: [
    "Danville",
    "Alamo",
    "San Ramon",
    "Dublin",
    "Pleasanton",
    "Blackhawk",
    "Diablo",
  ],
} as const;

export const aiHelpTowns = [
  {
    slug: "danville",
    name: "Danville",
    path: "/ai-help/danville",
    title: "AI help for Danville small businesses",
    description:
      "AI help for Danville small businesses on and around Hartz Avenue. A fixed-price setup for missed calls, reminders, reviews, and the inbox. Not hourly.",
    eyebrow: "Danville, California",
    intro: [
      "If you run a gym, a salon, a dental office, a realtor’s desk, a restaurant, or a shop on Hartz Avenue, the week disappears into the same chores. The phone rings while you are with someone. A reminder never goes out. A customer leaves, and nobody asks for a review.",
      "I live in Danville. I set up everyday AI tools for those chores, in plain English, and I teach you to run them yourself. A local gym owner was my first client. The same kind of help fits a boutique, a contractor who works for neighbors, or a front desk that is already busy.",
      "This is a fixed price for a specific job. You still approve anything that goes out under your name.",
    ],
    summary:
      "Hartz Avenue shops, and the gyms, salons, realtors, restaurants, and boutiques around downtown.",
    automations: [
      {
        title: "Missed-call text back",
        body: "When you are with a client on Hartz and the phone rings, a short text goes out: you saw the call, and when you will ring back. You still make the call. The person does not have to guess whether the shop is open.",
      },
      {
        title: "Appointment reminders",
        body: "A salon chair, a gym session, a cleaning, a dental visit. One reminder the day before, in your words, for the people on tomorrow’s book. You are not typing each one between customers.",
      },
      {
        title: "Review requests",
        body: "After the visit, a plain ask for a review, sent once, only to the people you choose. You read what comes back before you reply to it.",
      },
      {
        title: "Inbox triage",
        body: "Overnight notes for a realtor, a restaurant, or a boutique, sorted into what needs you today and what can wait. Monday morning is a short list, not a pile.",
      },
      {
        title: "Quotes and simple invoices",
        body: "A first draft of a quote, or a nudge on an invoice that is still open, using your prices and your tone. You check every number before it goes out.",
      },
    ],
    howLead:
      "You do not hire me by the hour. We name the two or three chores that eat the week, I set those up, and I teach you to run them. Anything that goes out under your name waits for your OK.",
    steps: [
      {
        title: "The chat",
        body: "Twenty minutes. Tell me about the shop and what fills the time between customers. We leave with the two or three jobs worth doing first. For a lot of Hartz businesses, that is the phone, the follow-up, and the reviews.",
      },
      {
        title: "The setup",
        body: "I set those up with everyday tools, in your voice, for a flat fee. Then we practice on real work from your week, until you can do a normal Tuesday without me in the room.",
      },
      {
        title: "After that",
        body: "Some owners stop there. Some want Care, so it keeps running, with fixes and a short monthly check-in. Care Plus adds one new small automation each quarter. If the staff should learn it too, that is a hands-on session, not a slide deck.",
      },
    ],
    pricingLead:
      "A single Danville shop usually starts with Quick Win or Full Setup, then decides on Care after running it for a bit.",
    faqs: [
      {
        question: "Do I need to be good with computers?",
        answer:
          "If you can email a customer, you can run this. I stay until that is true, and I say it in plain English. You do not have to learn a new product every month.",
      },
      {
        question: "Is this billed by the hour?",
        answer: pricingAnswer("No. A Danville shop should know the price before we start."),
      },
      {
        question: "What kinds of Danville businesses is this for?",
        answer:
          "The ones along Hartz Avenue and the ones just off it: gyms, salons, dentists, realtors, restaurants, boutiques, and small offices. Also contractors who live in Danville and sell to their neighbors. If someone on your team retypes the same kind of message every day, it is worth a look.",
      },
      {
        question: "Do you only work inside Danville?",
        answer:
          "Danville is home, and it is where I started. I also work with owners in Alamo, San Ramon, Pleasanton, Dublin, and Blackhawk and Diablo. Each of those towns has its own page. If you are next door, say so when you write.",
      },
    ],
    nearbyLead:
      "Alamo, San Ramon, Pleasanton, Dublin, and Blackhawk and Diablo have their own pages. Book a chat and name the town.",
    niche: townNicheLink,
    ctaBody:
      "Bring one chore from the shop. The missed call, the reminder, or the review you keep meaning to ask for.",
    relatedLead:
      "If you want a cautious guess at the hours, or a plain comparison of ChatGPT, Claude, Gemini, and Copilot, these two pages are free.",
    areaServed: ["Danville", "Alamo", "San Ramon", "Blackhawk", "Diablo"],
  },
  {
    slug: "alamo",
    name: "Alamo",
    path: "/ai-help/alamo",
    title: "AI help for Alamo small businesses",
    description:
      "AI help for Alamo small businesses in the small centers and for home-service pros. Fixed-price setup for missed calls, quotes, invoices, and reminders.",
    eyebrow: "Alamo, California",
    intro: [
      "Alamo does not have a long downtown. Most of the businesses I have in mind sit in a small strip center, or they work out of a truck: a dentist between patients, a landscaper between yards, an electrician writing the quote at the kitchen table after the kids are in bed.",
      "The chores are ordinary. A call comes in while you are on a job. An estimate sits in your notes. The invoice goes out late. A customer is never asked for a review.",
      "I set up everyday AI tools for those jobs and teach you to run them. You stay the one who talks to the customer, and you still check the numbers.",
    ],
    summary:
      "Small strip centers, and the home-service pros who write quotes between jobs. Contractors can read the No Estimate Left Behind starter pack.",
    automations: [
      {
        title: "Missed-call text back",
        body: "You are on a roof, under a sink, or with a patient. A text goes back so the person does not call the next name on the list. You return the call when your hands are free.",
      },
      {
        title: "Quotes from the notes you already took",
        body: "Home-service work waits on the estimate. A first draft comes from the notes you jotted on the job: the rooms, the measurements, the extra thing they asked for while you were there. You fix the numbers, then you send it.",
      },
      {
        title: "Invoice reminders",
        body: "The job is done and the invoice went out. A short, polite nudge if it is still open. You decide who gets one. Nothing goes out that you have not approved.",
      },
      {
        title: "Visit reminders",
        body: "The dental chair, the in-home consult, the window measurement. A reminder before the appointment, in your wording, so you are not the one remembering every address.",
      },
      {
        title: "A review ask after the work",
        body: "When the work was in someone’s house, the next job often comes from a neighbor who read about it. Once the job is done, the same plain ask for a review goes to every customer, and not before.",
      },
    ],
    howLead:
      "The offer is a fixed setup for the two or three chores that follow you home from the job. I teach you to run it. I do not leave you with an hourly bill and a login you are afraid to open.",
    steps: [
      {
        title: "What actually eats the evening",
        body: "On the chat, we skip the tour of tools. You tell me where the time goes: the call you could not take, the quote still in notes, the invoice you meant to send. We pick two or three.",
      },
      {
        title: "Set it up, then you do one",
        body: "I build the first version around your real customers and your real wording. Before we are done, you send a draft or a reminder yourself. That is the point of the flat fee.",
      },
      {
        title: "Only if you want a second chapter",
        body: "Care keeps an eye on it and fixes what breaks. Care Plus adds one new small automation each quarter. Training is there if a spouse, an office manager, or a tech should be able to run it too.",
      },
    ],
    pricingLead:
      "A one-truck shop and a small office in a center usually start with the same fixed setup. Care is for when you do not want to be the person who notices something broke.",
    faqs: [
      {
        question: "I am on job sites all day. Is this still for me?",
        answer:
          "Yes. The useful part is what happens when you cannot pick up: the text back, the quote draft from your notes, the reminder before you drive to the next house. You do the skilled work. The tool handles the repeat.",
      },
      {
        question: "Do you charge by the hour while the work is happening?",
        answer: pricingAnswer("No. There is no meter running while you are on a job."),
      },
      {
        question: "We are a two-person shop. Is that too small?",
        answer:
          "No. Alamo is full of businesses that size: a dentist with a front desk of one, a landscaper and the person who answers the phone, a contractor and a spouse who does the books at night. That is a good fit.",
      },
      {
        question: "Do I have to drive to an office for this?",
        answer:
          "No. The chat and the teaching can be a video call, or in town if that is easier. I live in Danville. I also work with owners in San Ramon, Pleasanton, Dublin, and Blackhawk and Diablo.",
      },
    ],
    nearbyLead:
      "Danville, San Ramon, Pleasanton, Dublin, and Blackhawk and Diablo have their own pages. The offer is the same.",
    niche: townNicheLink,
    ctaBody: "Bring the quote that sat in your notes, or the call you could not take on the job.",
    relatedLead:
      "One page is a rough guess of the hours in quotes, reminders, and follow-up. The other is which everyday tool I would open first for that job.",
    areaServed: ["Alamo", "Danville", "San Ramon", "Blackhawk", "Diablo"],
  },
  {
    slug: "san-ramon",
    name: "San Ramon",
    path: "/ai-help/san-ramon",
    title: "AI help for San Ramon small businesses",
    description:
      "AI help for San Ramon small businesses around Bishop Ranch and City Center. Fixed-price setup for family-service reminders, missed calls, and the inbox.",
    eyebrow: "San Ramon, California",
    intro: [
      "San Ramon is a different kind of town from a shop street. A lot of the small businesses sit around Bishop Ranch and City Center: family practices, tutoring and kids’ activities, dental offices, fitness studios, and the firms that serve people who work nearby.",
      "Those businesses live on the calendar and the inbox. Parents book, move a time, and write after dinner. A front desk can only hold so much of that.",
      "I set up everyday AI tools for the repeating parts, then I teach you and your staff to run them. You still decide what goes out under your name. The tools draft, remind, and sort. They do not replace the person a family came to see.",
    ],
    summary:
      "Bishop Ranch, City Center, and the family practices, studios, and services around them.",
    automations: [
      {
        title: "Missed-call text back",
        body: "The phone rings during a session, a class, or a visit. A text tells the parent or client when you will call back, so they do not have to try three times.",
      },
      {
        title: "Appointment reminders",
        body: "Classes, cleanings, consults, and kids’ appointments. A reminder before the slot, including the ones booked online last week. Your wording, not a generic blast.",
      },
      {
        title: "The after-dinner inbox",
        body: "Families write when their day is over. Those emails get sorted into what needs an answer tonight and what can wait for the morning. You still write the answer.",
      },
      {
        title: "Review requests people will actually see",
        body: "After a visit, one plain request. Parents ask each other where to go. You choose who is asked, and you read the review before you respond.",
      },
      {
        title: "Packages, plans, and invoices",
        body: "A draft of a studio package, a visit summary, or an invoice for a small firm near Bishop Ranch. You check it. A reminder goes out only if it sits unpaid.",
      },
    ],
    howLead:
      "We start from the front desk, not from a catalog of tools. A fixed setup covers the two or three repeats that fill the day. You and your staff learn to run them. Not hourly.",
    steps: [
      {
        title: "One real day",
        body: "In the chat you walk me through yesterday: who called, who missed a time, what was in the inbox after dinner. We choose the two or three repeats worth handing to a tool.",
      },
      {
        title: "Set it up where the work already is",
        body: "Reminders, call-backs, and the sorting happen in tools your desk can open. I write the first versions in your voice. The people who answer the phone practice before I am done.",
      },
      {
        title: "Care and training, separately",
        body: "Care is there if you want it kept current and fixed when something breaks. Care Plus adds one small automation each quarter. Team training is its own session when more than the owner should know how. You can take setup alone, or add either of the others.",
      },
    ],
    pricingLead:
      "A practice or a studio with a front desk often wants a setup, plus a training session so the person who answers the phone can run it. Care is optional upkeep.",
    faqs: [
      {
        question: "Can my front desk learn this, or only me?",
        answer:
          "Your staff can learn it. Setup includes teaching the people who will actually run it. If you want a longer hands-on session for the whole team, that is separate from the setup.",
      },
      {
        question: "Is the monthly fee an hourly bill in disguise?",
        answer: pricingAnswer("No. You can stop after setup."),
      },
      {
        question: "We are a family practice, not a software company. Does that matter?",
        answer:
          "That is the better fit. The work I set up is reminders, missed calls, review asks, and the inbox after parents get home. I am not asking you to build software.",
      },
      {
        question: "Is this only for businesses inside Bishop Ranch?",
        answer:
          "No. Bishop Ranch and City Center are the cluster I have in mind, and so are the studios, dentists, tutors, and restaurants around them. I also help owners in Danville, Alamo, Pleasanton, Dublin, and Blackhawk and Diablo. Each of those towns has its own page.",
      },
    ],
    nearbyLead:
      "Danville, Alamo, Pleasanton, Dublin, and Blackhawk and Diablo have their own pages. The offer is the same.",
    niche: townNicheLink,
    ctaBody:
      "Bring one afternoon from the front desk. Who called, who missed a time, and what was still in the inbox.",
    relatedLead:
      "One page estimates hours for a desk that reminds, answers, and follows up. The other compares the everyday tools by the job, with no scoreboard.",
    areaServed: ["San Ramon", "Dublin", "Pleasanton", "Danville", "Alamo"],
  },
  {
    slug: "pleasanton",
    name: "Pleasanton",
    path: "/ai-help/pleasanton",
    title: "AI help for Pleasanton small businesses",
    description:
      "AI help for Pleasanton shops on Main Street, offices in Hacienda, and stores at Stoneridge. Fixed-price setup. I live in Danville and drive over.",
    eyebrow: "Pleasanton, California",
    intro: [
      "Pleasanton has more than one kind of business street. Downtown is Main Street: boutiques, restaurants, salons, dental and medical offices, and the professional desks mixed in with them. Hacienda is the business park, with offices and the shops that serve the people who work there. Stoneridge Shopping Center is the indoor mall near the West Dublin/Pleasanton BART station.",
      "The chores still look ordinary. A call comes in while you are with a customer on Main Street. A reminder never goes out. The inbox fills after the workday in Hacienda. Nobody asks for a review.",
      "I live in Danville. I drive over to Pleasanton, or we work on a video call. I set up everyday AI tools for those chores, in plain English, and I teach you to run them yourself. You still approve anything that goes out under your name.",
    ],
    summary:
      "Main Street downtown, Hacienda, and Stoneridge Shopping Center. Shops, restaurants, offices, and the services around them.",
    automations: [
      {
        title: "Missed-call text back",
        body: "When you are with someone on Main Street, or in a meeting in Hacienda, and the phone rings, a short text goes out: you saw the call, and when you will ring back. You still make the call.",
      },
      {
        title: "Appointment reminders",
        body: "A salon chair downtown, a dental visit, a fitting, a consult. One reminder the day before, in your words, for the people on tomorrow’s book.",
      },
      {
        title: "The Hacienda inbox",
        body: "Notes that land while you are in meetings get sorted into what needs you today and what can wait. Monday morning is a short list, not a pile.",
      },
      {
        title: "Review requests",
        body: "After the visit, a plain ask for a review, sent once, only to the people you choose. You read what comes back before you reply.",
      },
      {
        title: "Quotes and simple invoices",
        body: "A first draft of a quote, or a nudge on an invoice that is still open, using your prices and your tone. You check every number before it goes out.",
      },
    ],
    howLead:
      "You do not hire me by the hour. We name the two or three chores that eat the week, I set those up, and I teach you to run them. Anything that goes out under your name waits for your OK.",
    steps: [
      {
        title: "The chat",
        body: "Twenty minutes, on a video call or in Pleasanton if that is easier. Tell me whether the week is a Main Street shop, a Hacienda office, or a store at Stoneridge, and what fills the time between customers.",
      },
      {
        title: "The setup",
        body: "I set those jobs up with everyday tools, in your voice, for a flat fee. Then we practice on real work from your week, until you can do a normal Tuesday without me in the room.",
      },
      {
        title: "After that",
        body: "Some owners stop there. Some want Care, so it keeps running, with fixes and a short monthly check-in. Care Plus adds one new small automation each quarter. If the staff should learn it too, that is a hands-on session.",
      },
    ],
    pricingLead:
      "A Pleasanton shop or a small Hacienda office usually starts with Quick Win or Full Setup, then decides on Care after running it for a bit.",
    faqs: [
      {
        question: "Do you come to Pleasanton, or is this remote?",
        answer:
          "I live in Danville. I drive over to Pleasanton when being in the room helps, and the chat and the teaching can also be a video call. You do not need an office visit for the setup to work.",
      },
      {
        question: "Is this billed by the hour?",
        answer: pricingAnswer("No. A Pleasanton shop should know the price before we start."),
      },
      {
        question: "What kinds of Pleasanton businesses is this for?",
        answer:
          "The ones on and around Main Street downtown: shops, restaurants, salons, dental and medical offices, and professional services. Also small offices in Hacienda, and stores at Stoneridge Shopping Center. If someone on your team retypes the same kind of message every day, it is worth a look.",
      },
      {
        question: "Do I need to be good with computers?",
        answer:
          "If you can email a customer, you can run this. I stay until that is true, and I say it in plain English.",
      },
      {
        question: "Do you only work in Pleasanton?",
        answer:
          "No. Pleasanton is one of the towns I serve. I also work with owners in Danville, Alamo, San Ramon, Dublin, and Blackhawk and Diablo. Each of those towns has its own page.",
      },
    ],
    nearbyLead:
      "Danville, Alamo, San Ramon, Dublin, and Blackhawk and Diablo have their own pages. Book a chat and name the town.",
    niche: townNicheLink,
    ctaBody:
      "Bring one chore from the shop or the office. The missed call, the reminder, or the inbox that filled while you were with someone.",
    relatedLead:
      "If you want a cautious guess at the hours, or a plain comparison of ChatGPT, Claude, Gemini, and Copilot, these two pages are free.",
    areaServed: ["Pleasanton", "Dublin", "Danville", "San Ramon"],
  },
  {
    slug: "dublin",
    name: "Dublin",
    path: "/ai-help/dublin",
    title: "AI help for Dublin small businesses",
    description:
      "AI help for Dublin shops at Persimmon Place, Hacienda Crossings, and Fallon Gateway. Fixed-price setup. I live in Danville and drive over.",
    eyebrow: "Dublin, California",
    intro: [
      "Dublin’s small businesses sit in shopping centers more than on one downtown street. Persimmon Place is at Hacienda Drive and Dublin Boulevard. Hacienda Crossings is across that same intersection. Fallon Gateway is farther east, by the Fallon Road exit off I-580. There are also shops and offices around Dublin Place and Amador Plaza Road.",
      "Those desks live on the phone, the calendar, and the inbox. A parent books, moves a time, and writes after dinner. A store associate cannot pick up while the floor is busy.",
      "I live in Danville. I drive over to Dublin, or we work on a video call. I set up everyday AI tools for the repeating parts, then I teach you and your staff to run them. You still decide what goes out under your name.",
    ],
    summary:
      "Persimmon Place, Hacienda Crossings, Fallon Gateway, and the shops and offices along Dublin Boulevard.",
    automations: [
      {
        title: "Missed-call text back",
        body: "The phone rings during a visit, a class, or a rush on the floor at Persimmon Place or Fallon Gateway. A text tells the person when you will call back, so they do not have to try three times.",
      },
      {
        title: "Appointment reminders",
        body: "Cleanings, consults, classes, and fittings. A reminder before the slot, including the ones booked online last week. Your wording, not a generic blast.",
      },
      {
        title: "The after-dinner inbox",
        body: "Families and customers write when their day is over. Those emails get sorted into what needs an answer tonight and what can wait for the morning. You still write the answer.",
      },
      {
        title: "Review requests people will actually see",
        body: "After a visit, one plain request. You choose who is asked, and you read the review before you respond.",
      },
      {
        title: "Packages, plans, and invoices",
        body: "A draft of a studio package, a visit summary, or an invoice. You check it. A reminder goes out only if it sits unpaid.",
      },
    ],
    howLead:
      "We start from the desk, not from a catalog of tools. A fixed setup covers the two or three repeats that fill the day. You and your staff learn to run them. Not hourly.",
    steps: [
      {
        title: "One real day",
        body: "In the chat you walk me through yesterday: who called, who missed a time, what was in the inbox after dinner. We choose the two or three repeats worth handing to a tool. We can do that on a video call, or in Dublin if that is easier.",
      },
      {
        title: "Set it up where the work already is",
        body: "Reminders, call-backs, and the sorting happen in tools your desk can open. I write the first versions in your voice. The people who answer the phone practice before I am done.",
      },
      {
        title: "Care and training, separately",
        body: "Care is there if you want it kept current and fixed when something breaks. Care Plus adds one small automation each quarter. Team training is its own session when more than the owner should know how.",
      },
    ],
    pricingLead:
      "A Dublin shop or a practice with a front desk often wants a setup, plus a training session so the person who answers the phone can run it. Care is optional upkeep.",
    faqs: [
      {
        question: "Do you come to Dublin, or is this remote?",
        answer:
          "I live in Danville. I drive over to Dublin when being in the room helps, and the chat and the teaching can also be a video call.",
      },
      {
        question: "Can my front desk learn this, or only me?",
        answer:
          "Your staff can learn it. Setup includes teaching the people who will actually run it. If you want a longer hands-on session for the whole team, that is separate from the setup.",
      },
      {
        question: "Is this billed by the hour?",
        answer: pricingAnswer("No. A Dublin shop should know the price before we start."),
      },
      {
        question: "Is this only for businesses inside the big shopping centers?",
        answer:
          "No. Persimmon Place, Hacienda Crossings, and Fallon Gateway are the clusters I have in mind, and so are the shops, restaurants, studios, and offices around Dublin Place, Amador Plaza Road, and the rest of Dublin Boulevard.",
      },
      {
        question: "Do you only work in Dublin?",
        answer:
          "No. Dublin is one of the towns I serve. I also work with owners in Danville, Alamo, San Ramon, Pleasanton, and Blackhawk and Diablo. Each of those towns has its own page.",
      },
    ],
    nearbyLead:
      "Pleasanton is next door, and Danville, Alamo, San Ramon, and Blackhawk and Diablo have their own pages too.",
    niche: townNicheLink,
    ctaBody:
      "Bring one afternoon from the desk. Who called, who missed a time, and what was still in the inbox.",
    relatedLead:
      "One page estimates hours for a desk that reminds, answers, and follows up. The other compares the everyday tools by the job, with no scoreboard.",
    areaServed: ["Dublin", "Pleasanton", "San Ramon", "Danville"],
  },
  {
    slug: "blackhawk",
    name: "Blackhawk & Diablo",
    path: "/ai-help/blackhawk",
    title: "AI help for Blackhawk and Diablo businesses",
    description:
      "AI help for Blackhawk and Diablo businesses near Blackhawk Plaza. I live in Danville and drive over, or we work remotely. Fixed-price setup. Not hourly.",
    eyebrow: "Blackhawk and Diablo, California",
    intro: [
      "Blackhawk and Diablo are unincorporated communities next to Danville, in Contra Costa County. Blackhawk sits east of town along Blackhawk Road and Camino Tassajara. Diablo is the small community at the foot of Mount Diablo, with the country club at its center. Neither has a city hall of its own. A lot of addresses here use a Danville mailing address.",
      "Blackhawk Plaza, at Camino Tassajara and Crow Canyon Road, is the shopping and dining center for this side of the valley. Most of the other businesses I have in mind work out of a home office or a truck: a contractor between houses, a designer, a small professional office, a service that comes to the customer.",
      "I live in Danville, a short drive from both. I come over when being in the room helps, or we work on a video call. I set up everyday AI tools for the chores that fill the week, and I teach you to run them yourself. You still approve anything that goes out under your name.",
    ],
    summary:
      "Blackhawk Plaza, and the home offices and home-service pros in Blackhawk and Diablo.",
    automations: [
      {
        title: "Missed-call text back",
        body: "You are with a client, on a job, or away from the desk. A text goes back so the person does not call the next name on the list. You return the call when you can.",
      },
      {
        title: "Quotes from the notes you already took",
        body: "A first draft comes from the notes you jotted on the visit: the rooms, the measurements, the extra thing they asked for while you were there. You fix the numbers, then you send it.",
      },
      {
        title: "Appointment and visit reminders",
        body: "The in-home consult, the plaza appointment, the measurement. A reminder before the slot, in your wording, so you are not the one remembering every address.",
      },
      {
        title: "Invoice reminders",
        body: "The work is done and the invoice went out. A short, polite nudge if it is still open. You decide who gets one. Nothing goes out that you have not approved.",
      },
      {
        title: "A review ask after the work",
        body: "When the work was in someone’s house, the next job often comes from a neighbor who read about it. Once the job is done, the same plain ask for a review goes to every customer, and not before.",
      },
    ],
    howLead:
      "The offer is a fixed setup for the two or three chores that follow you home from the day. I teach you to run it. I do not leave you with an hourly bill and a login you are afraid to open.",
    steps: [
      {
        title: "What actually eats the evening",
        body: "On the chat, we skip the tour of tools. You tell me where the time goes: the call you could not take, the quote still in notes, the invoice you meant to send. We pick two or three. The chat can be a video call, or in Blackhawk or Diablo if that is easier.",
      },
      {
        title: "Set it up, then you do one",
        body: "I build the first version around your real customers and your real wording. Before we are done, you send a draft or a reminder yourself. That is the point of the flat fee.",
      },
      {
        title: "Only if you want a second chapter",
        body: "Care keeps an eye on it and fixes what breaks. Care Plus adds one new small automation each quarter. Training is there if a spouse, an office manager, or a tech should be able to run it too.",
      },
    ],
    pricingLead:
      "A home office, a plaza shop, and a one-truck service usually start with the same fixed setup. Care is for when you do not want to be the person who notices something broke.",
    faqs: [
      {
        question: "Do you come to Blackhawk and Diablo, or is this remote?",
        answer:
          "I live in Danville, next door to both. I drive over when being in the room helps, and the chat and the teaching can also be a video call.",
      },
      {
        question: "Is this page only for Blackhawk, or for Diablo too?",
        answer:
          "Both. Blackhawk and Diablo are separate communities, and this page is for businesses in either one. Diablo is small and mostly residential, so a lot of the work there is a home office or a service that comes to the house. Blackhawk Plaza is the nearby shopping and dining center.",
      },
      {
        question: "Is this billed by the hour?",
        answer: pricingAnswer("No. There is no meter running while you are on a job."),
      },
      {
        question: "We are a two-person shop. Is that too small?",
        answer:
          "No. A contractor and a spouse who does the books at night, a designer working from home, a small office at the plaza: that size is a good fit.",
      },
      {
        question: "Do you only work in Blackhawk and Diablo?",
        answer:
          "No. I also work with owners in Danville, Alamo, San Ramon, Pleasanton, and Dublin. Each of those towns has its own page.",
      },
    ],
    nearbyLead:
      "Danville is next door, and Alamo, San Ramon, Pleasanton, and Dublin have their own pages. Book a chat and name Blackhawk or Diablo.",
    niche: townNicheLink,
    ctaBody:
      "Bring the quote that sat in your notes, or the call you could not take. Say whether you are in Blackhawk or Diablo.",
    relatedLead:
      "One page is a rough guess of the hours in quotes, reminders, and follow-up. The other is which everyday tool I would open first for that job.",
    areaServed: ["Blackhawk", "Diablo", "Danville", "Alamo"],
  },
] as const satisfies readonly AiHelpTown[];

export function aiHelpTown(slug: AiHelpTown["slug"]): AiHelpTown {
  const town = aiHelpTowns.find((item) => item.slug === slug);
  if (!town) {
    throw new Error(`Unknown AI help town: ${slug}`);
  }
  return town;
}
