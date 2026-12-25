import { contractors } from "@/config/contractors";
import { dentists } from "@/config/dentists";
import { gyms } from "@/config/gyms";
import type { NichePageContent } from "@/config/niche";
import { realtors } from "@/config/realtors";
import { restaurants } from "@/config/restaurants";
import { salons } from "@/config/salons";
import { publicPriceFloor, site } from "@/config/site";

/**
 * Hub for the business-type starter packs.
 * Prices render from the shared ladder. Do not paste a second price list here.
 */

export const starterPacks = {
  path: "/for",
  url: `${site.canonicalUrl}/for`,
  navLabel: "Starter packs",
  crumb: "Starter packs",
  title: "Starter packs by business type",
  description: `Starter packs for gyms, salons, dentists, realtors, restaurants, and contractors in Danville and the Tri-Valley. ${publicPriceFloor}. Not hourly.`,
  serviceType: "Small-business AI starter packs",
  eyebrow: "Danville, Alamo, San Ramon & the Tri-Valley",
  headline: "Starter packs by business type",
  intro: [
    "A gym desk, a salon chair, a dental front office, a realtor’s phone, a restaurant inbox, and a contractor on a job site do not have the same week. The prices are the same. The chores are not.",
    "Each pack is the follow-up I set up most often for that kind of business, with the tools you already use. I teach you and your staff to run it yourselves. You still approve anything that goes out under your name.",
    "This is the AI side of local consulting for businesses in Danville, Alamo, San Ramon, and the Tri-Valley. I teach you to fish, so you run it yourself. Tech consulting is there when the computers and accounts are the problem.",
  ],
  packsTitle: "Pick the week you actually have",
  packsLead: "Open the pack for your business. The three jobs are on that page, in plain English.",
  pricingTitle: "The same prices for every pack",
  pricingLead: "A fixed setup, then Care only if you want it. The number does not change because you run a cafe instead of a gym.",
  ctaBody:
    "Bring one chore from this week. The reminder, the lead, the review, or the form that sat in the inbox.",
  crossTitle: "Other starter packs",
  crossLead: "Same fixed prices. The chores are the ones that fill that kind of week.",
  crossHubLabel: "All starter packs",
} as const;

export const starterPackPages: readonly NichePageContent[] = [
  gyms,
  salons,
  dentists,
  realtors,
  restaurants,
  contractors,
];

export const townNicheLink = {
  before: "Gyms, salons, dentists, realtors, restaurants, and contractors each have a starter pack.",
  href: starterPacks.path,
  label: starterPacks.title,
  after: "The prices are the same. The chores match the business.",
} as const;
