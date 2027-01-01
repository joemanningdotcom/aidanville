import { offerById, site, websiteOffers } from "@/config/site";

/**
 * Public FAQ page.
 * Prices are read from site.ts. Do not paste dollar amounts into this file.
 */

const launch = websiteOffers.launch;
const websiteCare = websiteOffers.care;
const quickWin = offerById("quick-win");
const fullSetup = offerById("full-setup");
const care = offerById("care");
const carePlus = offerById("care-plus");
const training = offerById("training");
const trainingDetail = training.description
  .replace(/^Optional\.\s*/, "")
  .replace(/\.$/, "")
  .replace(/^./, (letter) => letter.toLowerCase());

export type FaqLink = {
  href: string;
  label: string;
};

export type FaqItem = {
  question: string;
  answer: string;
  links: readonly FaqLink[];
};

export type FaqGroup = {
  id: string;
  title: string;
  items: readonly FaqItem[];
};

export const faqPage: {
  path: string;
  url: string;
  crumb: string;
  title: string;
  description: string;
  eyebrow: string;
  headline: string;
  intro: string;
  groups: readonly FaqGroup[];
} = {
  path: "/faq",
  url: `${site.canonicalUrl}/faq`,
  crumb: "Questions",
  title: "Questions people ask about AI Danville",
  description:
    "Plain answers about AI Danville in Danville and the Tri-Valley: websites, tech help, AI setups, published prices, and how the work starts.",
  eyebrow: "Danville and the Tri-Valley",
  headline: "Questions people ask about AI Danville",
  intro:
    "Short answers you can use as they are. The published prices are fixed. They are not hourly.",
  groups: [
    {
      id: "websites",
      title: "Websites",
      items: [
        {
          question: "How much does a website from AI Danville cost?",
          answer: `AI Danville designs and launches a local business website for ${launch.pricePhrase}. ${launch.payment} ${websiteCare.name} is ${websiteCare.pricePhrase}, the recommended default, and still optional.`,
          links: [
            { href: "/websites", label: "Website details" },
            { href: "/pricing", label: "Published prices" },
          ],
        },
        {
          question: "How do I update my website?",
          answer:
            "You email AI Danville what you want changed. Joe handles the small updates, so you do not have to log in and hunt for the right box.",
          links: [{ href: "/websites", label: "How the website works" }],
        },
        {
          question: "What is Website Care?",
          answer: `${websiteCare.name} from AI Danville is ${websiteCare.pricePhrase}, the recommended default after launch, and it is still optional. It covers hosting management, domain and SSL watching, security and uptime checks, backups, and minor updates sent by email, up to 30 minutes a month, handled within 2 business days, and unused time does not roll over.`,
          links: [{ href: "/websites", label: "What Website Care includes" }],
        },
        {
          question: "What happens if I want to cancel Care?",
          answer: `Website Care is optional. If you cancel Website Care, you keep the site files and the domain. AI ${care.name} is also optional, and you can stop after setup.`,
          links: [
            { href: "/websites", label: "Website Care" },
            { href: "/pricing", label: "Care prices" },
          ],
        },
      ],
    },
    {
      id: "tech",
      title: "Tech help",
      items: [
        {
          question: "What tech help does AI Danville offer?",
          answer:
            "AI Danville does local tech consulting for the computers, email, accounts, Wi-Fi, printers, files, and software a shop already uses. We agree a fixed price before any tech work starts, and that tech price is not on the published AI list.",
          links: [{ href: "/tech", label: "Tech consulting" }],
        },
        {
          question: "Do you come in person?",
          answer:
            "Yes. Joe Manning lives in Danville, and he drives over when being in the room helps, or the work can be a video call.",
          links: [
            { href: "/ai-help/danville", label: "Danville" },
            { href: "/ai-help", label: "Town pages" },
          ],
        },
      ],
    },
    {
      id: "ai",
      title: "AI setups",
      items: [
        {
          question: "What is an AI Quick Win?",
          answer: `An AI Quick Win from AI Danville is ${quickWin.pricePhrase}. ${quickWin.description} You approve anything that goes out under your name.`,
          links: [
            { href: "/ai", label: "AI consulting" },
            { href: "/pricing#quick-win", label: "Quick Win price" },
          ],
        },
        {
          question: "What is a Full Setup?",
          answer: `A Full Setup from AI Danville is ${fullSetup.pricePhrase}. ${fullSetup.description} You approve anything that goes out under your name.`,
          links: [
            { href: "/ai", label: "AI consulting" },
            { href: "/pricing#full-setup", label: "Full Setup price" },
          ],
        },
        {
          question: "What kinds of businesses is this a good fit for?",
          answer:
            "AI Danville is a fit for local shops, clinics, studios, and offices. The starter packs are written for gyms and studios, salons, dentists, realtors, restaurants, and contractors in Danville and the Tri-Valley.",
          links: [
            { href: "/for", label: "Starter packs" },
            { href: "/for/gyms", label: "Gyms and studios" },
            { href: "/for/contractors", label: "Contractors" },
          ],
        },
        {
          question: "Can you train my staff?",
          answer: `Yes. AI Danville setup includes teaching the people who will run it. ${training.name} is ${training.pricePhrase}, ${trainingDetail}.`,
          links: [
            { href: "/ai", label: "AI consulting" },
            { href: "/pricing#training", label: "Training price" },
          ],
        },
      ],
    },
    {
      id: "pricing",
      title: "Pricing & payment",
      items: [
        {
          question: "Do you bill hourly?",
          answer: `No. AI Danville uses fixed published prices, including ${launch.name} at ${launch.pricePhrase}, ${quickWin.name} at ${quickWin.pricePhrase}, and ${fullSetup.name} at ${fullSetup.pricePhrase}. Extra work is a new fixed-price add-on, agreed before any work starts.`,
          links: [
            { href: "/pricing", label: "Published prices" },
            { href: "/start", label: "Which option fits" },
          ],
        },
        {
          question: "What does AI Care cost?",
          answer: `AI ${care.name} from AI Danville is ${care.pricePhrase}: ${care.description.replace(/\.$/, "")}. ${carePlus.name} is ${carePlus.pricePhrase}: ${carePlus.description.replace(/\.$/, "")}. Care is optional, and you can stop after setup.`,
          links: [{ href: "/pricing#care", label: "Care and Care Plus" }],
        },
      ],
    },
    {
      id: "area",
      title: "Area & how I work",
      items: [
        {
          question: "What does AI Danville do?",
          answer:
            "AI Danville builds a website you can update by email, and does local consulting for tech and AI. Joe Manning in Danville handles the website and your domain, business email, and other everyday tech, and he sets up everyday AI tools for the chores that fill the week.",
          links: [
            { href: "/websites", label: "Websites" },
            { href: "/tech", label: "Tech" },
            { href: "/ai", label: "AI" },
          ],
        },
        {
          question: "Who runs AI Danville?",
          answer:
            "Joe Manning runs AI Danville. He lives in Danville and helps local shops, clinics, studios, and offices with the website, the tech, and everyday AI tools, in plain English.",
          links: [{ href: "/#about", label: "About Joe" }],
        },
        {
          question: "What areas do you serve?",
          answer:
            "AI Danville serves Danville, Alamo, San Ramon, Pleasanton, Dublin, Blackhawk and Diablo, and the rest of the Tri-Valley. Say the town when you write.",
          links: [
            { href: "/ai-help/danville", label: "Danville" },
            { href: "/ai-help/alamo", label: "Alamo" },
            { href: "/ai-help/san-ramon", label: "San Ramon" },
            { href: "/ai-help/pleasanton", label: "Pleasanton" },
            { href: "/ai-help/dublin", label: "Dublin" },
            { href: "/ai-help/blackhawk", label: "Blackhawk and Diablo" },
          ],
        },
        {
          question: "Do I need to be technical?",
          answer:
            "No. If you can send an email, you can work with AI Danville. Joe stays until you can do a normal week without him in the room, and he says it in plain English.",
          links: [{ href: "/start", label: "Which option fits" }],
        },
        {
          question: "How do I get started?",
          answer:
            "Tell AI Danville about the business, the town, and whether it is a website, the tech, the AI, or more than one. The first chat is 20 minutes, and there is no pitch.",
          links: [
            { href: "/#contact", label: "Book a free 20-min chat" },
            { href: "/start", label: "Which option fits" },
          ],
        },
      ],
    },
  ],
};

export const faqItems: readonly FaqItem[] = faqPage.groups.flatMap((group) => group.items);
