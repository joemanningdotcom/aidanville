import Link from "next/link";
import { starterPackPages, starterPacks } from "@/config/starter-packs";
import { contact, hero, howItWorks, site } from "@/config/site";
import { starterPacksJsonLd } from "@/lib/niche-jsonld";
import { PriceLadder } from "@/components/price-ladder";

const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-canvas";

const textLink = `rounded-md font-semibold underline underline-offset-4 ${focusRing}`;

const heading = "font-display text-3xl font-extrabold tracking-tight sm:text-4xl";

export function StarterPacksPage() {
  const jsonLd = JSON.stringify(starterPacksJsonLd()).replaceAll("<", "\\u003c");

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <article className="px-5 py-12 sm:px-8 md:py-16">
        <div className="mx-auto w-full max-w-6xl">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-semibold">
              <li>
                <Link href="/" className={textLink}>
                  Home
                </Link>
              </li>
              <li className="flex items-center gap-2">
                <span aria-hidden="true" className="text-muted">
                  /
                </span>
                <span aria-current="page">{starterPacks.crumb}</span>
              </li>
            </ol>
          </nav>

          <header className="mt-6 max-w-3xl">
            <p className="font-display text-sm font-extrabold uppercase tracking-[0.16em]">
              {starterPacks.eyebrow}
            </p>
            <h1 className="mt-3 font-display text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl">
              {starterPacks.headline}
            </h1>
            {starterPacks.intro.map((paragraph) => (
              <p key={paragraph} className="mt-4 text-lg leading-relaxed">
                {paragraph}
              </p>
            ))}
          </header>

          <section aria-labelledby="packs-heading" className="mt-14">
            <h2 id="packs-heading" className={heading}>
              {starterPacks.packsTitle}
            </h2>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted">{starterPacks.packsLead}</p>
            <ul className="mt-8 grid gap-4 md:grid-cols-2">
              {starterPackPages.map((page) => (
                <li key={page.path} className="flex flex-col rounded-3xl border border-line bg-card px-5 py-6 sm:px-6">
                  <p className="font-display text-sm font-extrabold uppercase tracking-[0.16em]">
                    {page.navLabel}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-extrabold">
                    <Link href={page.path} className={textLink}>
                      {page.headline}
                    </Link>
                  </h3>
                  <p className="mt-4 border-l-4 border-gold pl-4 text-lg font-semibold leading-snug">
                    {page.pitch}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="pricing-heading" className="mt-16">
            <h2 id="pricing-heading" className={heading}>
              {starterPacks.pricingTitle}
            </h2>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted">{starterPacks.pricingLead}</p>
            <PriceLadder />
            <p className="mt-8 max-w-3xl text-lg font-semibold leading-relaxed">{howItWorks.footnote}</p>
          </section>

          <section
            aria-labelledby="book-heading"
            className="mt-16 max-w-3xl rounded-3xl border border-line bg-canvas-deep px-5 py-8 sm:px-8"
          >
            <h2 id="book-heading" className={heading}>
              {contact.title}
            </h2>
            <p className="mt-4 text-lg leading-relaxed">{starterPacks.ctaBody}</p>
            <p className="mt-4 text-lg leading-relaxed text-muted">{contact.intro}</p>
            <p className="mt-6">
              <Link href="/#contact" className={`btn-solid text-lg ${focusRing}`}>
                {hero.cta}
              </Link>
            </p>
            <p className="mt-4 text-muted">
              {contact.mailtoLead}{" "}
              <a href={`mailto:${site.email}`} className={textLink}>
                {site.email}
              </a>
            </p>
          </section>
        </div>
      </article>
    </>
  );
}
