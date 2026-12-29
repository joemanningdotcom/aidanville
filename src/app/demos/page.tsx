import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Poppins } from "next/font/google";
import { websiteOffers } from "@/config/site";

const launch = websiteOffers.launch;
const care = websiteOffers.care;

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Website demos",
  description:
    `See what a managed small-business website from AI Danville could look like. ${launch.price} design and launch, optional ${care.price} care.`,
  alternates: { canonical: "https://aidanville.com/demos" },
};

const demos = [
  {
    href: "/demos/copper-joist",
    name: "Copper & Joist Remodeling",
    type: "Residential remodeling contractor",
    image: "/demos/screens/copper-joist.png",
    alt: "Screenshot of the Copper & Joist Remodeling demo homepage",
  },
  {
    href: "/demos/mira-house",
    name: "Mira House Pilates",
    type: "Boutique fitness studio",
    image: "/demos/screens/mira-house.png",
    alt: "Screenshot of the Mira House Pilates demo homepage",
  },
  {
    href: "/demos/fig-foil",
    name: "Fig & Foil",
    type: "Hair salon",
    image: "/demos/screens/fig-foil.png",
    alt: "Screenshot of the Fig & Foil demo homepage",
  },
] as const;

export default function DemosIndexPage() {
  return (
    <div className={`${poppins.className} mx-auto w-full max-w-6xl px-5 py-12 sm:px-8`}>
      <p className="text-sm font-semibold uppercase tracking-[0.14em] text-gold">
        Managed websites
      </p>
      <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
        What your site could look like
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
        Three fictional local businesses, each with its own look. A real site
        would use your name, photos, services, and booking tools. Design and
        launch is {launch.price}. Optional hosting, maintenance, and minor updates are
        {care.price}.
      </p>
      <p className="mt-4">
        <Link href="/websites" className="btn-solid">
          See the website offer
        </Link>
      </p>

      <ul className="mt-10 grid gap-6 md:grid-cols-3">
        {demos.map((demo) => (
          <li key={demo.href} className="overflow-hidden rounded-2xl border border-line bg-card">
            <Link href={demo.href} className="block text-ink no-underline">
              <span className="relative block aspect-[16/10] bg-canvas-deep">
                <Image
                  src={demo.image}
                  alt={demo.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 360px"
                  className="object-cover"
                />
              </span>
              <span className="block p-5">
                <span className="block text-sm font-semibold text-gold">{demo.type}</span>
                <span className="mt-1 block font-display text-2xl font-extrabold">
                  {demo.name}
                </span>
                <span className="mt-3 block text-sm leading-relaxed text-muted">
                  {launch.price} design and launch. Optional {care.price} care.{" "}
                  <span className="underline">View the demo</span>
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <p className="mt-10 max-w-2xl text-base leading-relaxed text-muted">
        Want a site like these for your business?{" "}
        <Link href="/websites">
          Read the {launch.price} / {care.price.replace("/month", "")} website offer
        </Link>
        .
      </p>
    </div>
  );
}
