import { site } from "@/config/site";

/**
 * Free guide: which everyday AI tool fits a small business, by job.
 * No service prices and no vendor prices. Image tools stay a category, not a brand list.
 */

export const whichAiTool = {
  path: "/guides/which-ai-tool",
  title: "Which AI tool should my small business use?",
  description:
    "A plain-English comparison of ChatGPT, Claude, Gemini, Copilot, and AI image generators for Danville and Tri-Valley small businesses.",
  eyebrow: "Free guide · Danville and the Tri-Valley",
  lede: "You do not need five logins and a weekend of videos. If you run a shop, a clinic, a studio, or an office in Danville or the Tri-Valley, you need one tool that fits the work already on your desk.",
  second:
    "This page compares the everyday ones I set up with neighbors: ChatGPT, Claude, Gemini, Copilot, and AI image generators. Same jobs. Plain English. No scores.",
  positioning:
    "This guide is part of local AI consulting for Danville and the Tri-Valley. I teach you to fish, so you run it yourself. Pick the job that eats your week. The tool comes second.",
  tableTitle: "Compare them by the job",
  tableIntro:
    "A filled-in cell is where I would start for that job. “Not this job” means don’t force it. None of these notes are a prize. The right tool is the one you will still open on a Tuesday.",
  tableCaption:
    "Comparison of ChatGPT, Claude, Gemini, Copilot, and AI image generators by small-business job.",
  swipeHint: "Swipe sideways to see every tool.",
  toolsTitle: "The tools, one at a time",
  toolsIntro: "Read the row for your job, then the short section for the tool you are considering.",
  faqTitle: "Questions I hear",
  cta: {
    title: "Want this set up for your business?",
    body: "Bring one job that eats your week. I’ll match a tool to it, set it up in your voice, and teach you and your staff to run it. Get your AI freedom. I teach you to fish, so you run it yourself.",
    button: "Book a free 20-min chat",
    href: "/#contact",
    note: "Twenty minutes, and no pitch.",
  },
  homeCallout: {
    kicker: "Free guide",
    body: "ChatGPT, Claude, Gemini, Copilot, and AI image generators, compared by the jobs a Danville business actually does.",
  },
} as const;

export const whichAiToolUrl = `${site.canonicalUrl}${whichAiTool.path}`;

export const aiTools = [
  {
    id: "chatgpt",
    name: "ChatGPT",
    bestAt:
      "The mix of small jobs an owner does in one sitting: an email, a quote, a caption, and a first pass at a picture.",
    fits: "You are starting from zero, or you want one login for most of the week. A good fit for shops, studios, and offices that do a bit of everything.",
    tip: "Before you ask for a draft, paste a short note about the business and two emails you were proud of. Say “match this, and do not sound like an ad.” Save it, so tomorrow does not start from a blank page.",
  },
  {
    id: "claude",
    name: "Claude",
    bestAt:
      "Longer writing that has to stay careful. A proposal, a policy, a follow-up after a hard conversation, a document you need in plain English.",
    fits: "Anyone whose work is mostly words and judgment. Clinics and offices that write things people will read slowly.",
    tip: "Paste the whole thing, not a summary of it. Ask for a version a busy customer would finish. Then read it out loud and change the one sentence that is not you.",
  },
  {
    id: "gemini",
    name: "Gemini",
    bestAt:
      "Work that already lives in Google: Gmail, Docs, Sheets, and a quick look-up when you want the tool to go find something.",
    fits: "Businesses that run on Google and do not want another window to copy and paste into.",
    tip: "Ask it where it looked, then open the link. A confident sentence is not a source.",
  },
  {
    id: "copilot",
    name: "Copilot",
    bestAt:
      "The file you already have open. Tightening a quote in Word, making sense of a spreadsheet in Excel, drafting from an Outlook thread.",
    fits: "Offices that live in Microsoft. If the work never leaves Word, Excel, and Outlook, start here.",
    tip: "Use it on the document in front of you. “Shorten this quote and keep our numbers” beats a blank chat that has never seen the file.",
  },
  {
    id: "images",
    name: "AI image generators",
    bestAt:
      "A picture for a post, a flyer, or a special, when you can describe the real scene. The image tools inside ChatGPT and Gemini cover a lot of this.",
    fits: "Businesses that post their work, their food, their storefront, or a before-and-after, and do not want to wait on a designer for every square.",
    tip: "Describe what is actually there: the dish, the street, the color of the awning. Say what must not show up. Do not publish a face unless you have permission, and do not present an AI picture as a photo of work you did not do. Open a dedicated image generator when the picture is the whole job and you will use it every week.",
  },
] as const;

export type AiToolId = (typeof aiTools)[number]["id"];

export const aiToolJobs: ReadonlyArray<{
  job: string;
  notes: Record<AiToolId, string>;
}> = [
  {
    job: "Emails and quotes",
    notes: {
      chatgpt: "Everyday drafts in your voice, once you show it a real email.",
      claude: "The long quote, the careful reply, the one you keep rewriting.",
      gemini: "Strong when the thread is already in Gmail.",
      copilot: "Strong when the draft is already in Outlook or Word.",
      images: "Not this job.",
    },
  },
  {
    job: "Review replies",
    notes: {
      chatgpt: "A friendly first draft you can send after you read it.",
      claude: "Better when the review is long, upset, or detailed.",
      gemini: "Fine for a short public reply.",
      copilot: "Fine if you are writing the reply in Word.",
      images: "Not this job.",
    },
  },
  {
    job: "Social posts",
    notes: {
      chatgpt: "A week of captions from work you already did.",
      claude: "Fewer posts, and a more careful voice.",
      gemini: "Handy when a post needs a fact checked.",
      copilot: "Usable. Not the reason to pick it.",
      images: "The picture that goes with the post.",
    },
  },
  {
    job: "Research",
    notes: {
      chatgpt: "A clear brief. You still check the source.",
      claude: "A long page or PDF, summarized without the fluff.",
      gemini: "Useful when you want it to look something up.",
      copilot: "Best when the answer is already in your own files.",
      images: "Not this job.",
    },
  },
  {
    job: "Docs and spreadsheets",
    notes: {
      chatgpt: "Outlines, rewrites, and a simple table.",
      claude: "Long documents turned into plain English.",
      gemini: "The natural fit inside Docs and Sheets.",
      copilot: "The natural fit inside Word and Excel.",
      images: "Not this job.",
    },
  },
  {
    job: "Images for marketing",
    notes: {
      chatgpt: "A simple picture while you are already in the chat.",
      claude: "Words, not pictures.",
      gemini: "A picture next to the Google apps you may already use.",
      copilot: "Not this job.",
      images: "When the picture is the whole point.",
    },
  },
];

export const whichAiToolFaqs = [
  {
    question: "Do I need every tool on this page?",
    answer:
      "No. Most small businesses around Danville do well with one writing tool, plus a way to make a simple image if they post. Add a second tool only when the first one keeps missing a job you do every week.",
  },
  {
    question: "I only have time to learn one. Where do I start?",
    answer:
      "Start with the job that eats the week, and with the apps you already open. Mail and documents in Google: try Gemini. Word, Excel, and Outlook: try Copilot. Starting fresh and doing a bit of everything: try ChatGPT. The writing is long or has to be careful: try Claude on that one job before you decide.",
  },
  {
    question: "How do I make it sound like us?",
    answer:
      "Show it your real words. Paste two or three things you wrote, say what to keep, and say what sounds wrong. Save that as the tool’s custom instructions, so Monday does not start from zero.",
  },
  {
    question: "What should I never paste into a chat?",
    answer:
      "Card numbers, passwords, medical details, and a client’s private story. A clinic, or anyone who keeps personal records, should take the names out first. If the tool has a setting that keeps your chats out of training, turn it on. If you would not hand the text to a stranger at a counter on Hartz Avenue, do not paste it.",
  },
  {
    question: "Can it make the pictures for posts and flyers?",
    answer:
      "Yes, as a first version. Describe the real thing: the special, the storefront, the finished job. You still look at it before it goes out under your name. If a picture looks like a real person, you need permission to use it. Do not present an AI picture as a photo of work you did not do.",
  },
  {
    question: "Will this replace my staff?",
    answer:
      "No. It shortens chores they already do, like the review reply, the quote follow-up, and the caption. The person who knows the customer still decides what goes out. The aim is that your team can run it without me in the room. I teach you to fish.",
  },
  {
    question: "What if I pick one and it is the wrong fit?",
    answer:
      "Use it on real work for a week. If you are still opening it for the same job, you picked well. If you keep avoiding it, the tool is wrong or the setup is. That is a short conversation, not a new pile of apps.",
  },
] as const;
