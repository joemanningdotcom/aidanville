import type { Metadata } from "next";
import Link from "next/link";
import { PriceLadder } from "@/components/price-ladder";
import { faqPage } from "@/config/faq";
import { pricingPage } from "@/config/websites";
import { startPage } from "@/config/start";
import { contact, hero, howItWorks, site, websiteContactHref } from "@/config/site";
import { contentPageMetadata } from "@/lib/metadata";
import { pricingJsonLd } from "@/lib/pricing-jsonld";

const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-canvas";

export const metadata: Metadata = contentPageMetadata({
  title: pricingPage.title,
  description: pricingPage.description,
  url: pricingPage.url,
});

export default function Page() {
  const jsonLd = JSON.stringify(pricingJsonLd()).replaceAll("<", "\\u003c");

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <article className="px-5 py-12 sm:px-8 md:py-16">
        <div className="mx-auto w-full max-w-6xl">
          <header className="max-w-3xl">
            <p className="font-display text-sm font-extrabold uppercase tracking-[0.16em]">
              {pricingPage.eyebrow}
            </p>
            <h1 className="mt-3 font-display text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl">
              {pricingPage.headline}
            </h1>
            <p className="mt-5 text-lg leading-relaxed">{pricingPage.intro}</p>
            <p className="mt-4 text-lg leading-relaxed">
              Not sure which?{" "}
              <Link
                href={startPage.path}
                className={`rounded-md font-semibold underline underline-offset-4 ${focusRing}`}
              >
                See which option fits
              </Link>
              .
            </p>
            <p className="mt-3 text-lg leading-relaxed">
              <Link
                href={faqPage.path}
                className={`rounded-md font-semibold underline underline-offset-4 ${focusRing}`}
              >
                Questions people ask about AI Danville
              </Link>
            </p>
          </header>
          <PriceLadder anchors />
          <p className="mt-8 max-w-3xl text-lg font-semibold leading-relaxed">{howItWorks.footnote}</p>
          <p className="mt-8">
            <Link href={websiteContactHref} className={`btn-solid text-lg ${focusRing}`}>
              {hero.cta}
            </Link>
          </p>
          <p className="mt-4 text-muted">
            {contact.mailtoLead}{" "}
            <a
              href={`mailto:${site.email}`}
              className={`rounded-md font-semibold underline underline-offset-4 ${focusRing}`}
            >
              {site.email}
            </a>
          </p>
        </div>
      </article>
    </>
  );
}
