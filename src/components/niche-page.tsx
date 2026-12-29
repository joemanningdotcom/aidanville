import Link from "next/link";
import { aiHelpTowns } from "@/config/ai-help";
import type { NichePageContent } from "@/config/niche";
import { starterPackPages, starterPacks } from "@/config/starter-packs";
import { contact, hero, howItWorks, site, websiteContactHref } from "@/config/site";
import { websiteCta, websitesPage } from "@/config/websites";
import { nicheJsonLd } from "@/lib/niche-jsonld";
import { PriceLadder } from "@/components/price-ladder";

const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-canvas";

const textLink = `rounded-md font-semibold underline underline-offset-4 ${focusRing}`;

const heading = "font-display text-3xl font-extrabold tracking-tight sm:text-4xl";

export function NichePage({ page }: { page: NichePageContent }) {
  const jsonLd = JSON.stringify(nicheJsonLd(page)).replaceAll("<", "\\u003c");
  const siblings = starterPackPages.filter((item) => item.path !== page.path);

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
                <Link href={starterPacks.path} className={textLink}>
                  {starterPacks.crumb}
                </Link>
              </li>
              <li className="flex items-center gap-2">
                <span aria-hidden="true" className="text-muted">
                  /
                </span>
                <span aria-current="page">{page.crumb}</span>
              </li>
            </ol>
          </nav>

          <header className="mt-6 max-w-3xl">
            <p className="font-display text-sm font-extrabold uppercase tracking-[0.16em]">
              {page.eyebrow}
            </p>
            <h1 className="mt-3 font-display text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl">
              {page.headline}
            </h1>
            <p className="mt-6 border-l-4 border-gold pl-4 text-xl font-semibold leading-snug">
              {page.pitch}
            </p>
            {page.intro.map((paragraph) => (
              <p key={paragraph} className="mt-4 text-lg leading-relaxed">
                {paragraph}
              </p>
            ))}
          </header>

          {page.guardrail ? (
            <aside className="mt-10 max-w-3xl rounded-3xl border border-gold bg-card px-5 py-6 sm:px-6">
              <h2 className="font-display text-2xl font-extrabold">{page.guardrail.title}</h2>
              <p className="mt-3 text-lg leading-relaxed">{page.guardrail.body}</p>
            </aside>
          ) : null}

          <section aria-labelledby="automate-heading" className="mt-14 max-w-3xl">
            <h2 id="automate-heading" className={heading}>
              {page.automateTitle}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">{page.automateLead}</p>
            <ol className="mt-8 space-y-4">
              {page.automations.map((item, index) => (
                <li key={item.title} className="rounded-3xl border border-line bg-card px-5 py-6 sm:px-6">
                  <h3 className="font-display text-xl font-extrabold">
                    <span aria-hidden="true">{index + 1}. </span>
                    {item.title}
                  </h3>
                  <p className="mt-2 text-lg leading-relaxed text-muted">{item.body}</p>
                </li>
              ))}
            </ol>
            {page.botTitle && page.botBody ? (
              <div className="mt-4 rounded-3xl border border-line bg-canvas-deep px-5 py-6 sm:px-6">
                <h3 className="font-display text-xl font-extrabold">{page.botTitle}</h3>
                <p className="mt-2 text-lg leading-relaxed text-muted">{page.botBody}</p>
              </div>
            ) : null}
          </section>

          <section aria-labelledby="tools-heading" className="mt-16 max-w-3xl">
            <h2 id="tools-heading" className={heading}>
              {page.toolsTitle}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">{page.toolsLead}</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {page.tools.map((tool) => (
                <li
                  key={tool}
                  className="rounded-3xl border border-line bg-card px-5 py-4 text-lg font-semibold"
                >
                  {tool}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="value-heading" className="mt-16 max-w-3xl">
            <h2 id="value-heading" className={heading}>
              {page.valueTitle}
            </h2>
            {page.value.map((paragraph) => (
              <p key={paragraph} className="mt-4 text-lg leading-relaxed">
                {paragraph}
              </p>
            ))}
            {page.fitGood && page.fitNotYet ? (
              <dl className="mt-6 space-y-4">
                <div className="rounded-3xl border border-line bg-card px-5 py-5">
                  <dt className="font-display text-xl font-extrabold">Good fit</dt>
                  <dd className="mt-2 text-lg leading-relaxed text-muted">{page.fitGood}</dd>
                </div>
                <div className="rounded-3xl border border-line bg-card px-5 py-5">
                  <dt className="font-display text-xl font-extrabold">Probably not yet</dt>
                  <dd className="mt-2 text-lg leading-relaxed text-muted">{page.fitNotYet}</dd>
                </div>
              </dl>
            ) : null}
          </section>

          {page.exampleMath ? (
            <section aria-labelledby="example-math-heading" className="mt-16 max-w-3xl">
              <h2 id="example-math-heading" className={heading}>
                {page.exampleMath.title}
              </h2>
              <p className="mt-4 text-lg font-semibold leading-relaxed">
                Example math, not your numbers and not a promise.
              </p>
              <p className="mt-4 font-display text-2xl font-extrabold leading-snug tracking-tight">
                {page.exampleMath.formula}
              </p>
              <p className="mt-4 text-lg leading-relaxed text-muted">{page.exampleMath.body}</p>
            </section>
          ) : null}

          <section aria-labelledby="pricing-heading" className="mt-16">
            <h2 id="pricing-heading" className={heading}>
              {page.pricingTitle}
            </h2>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted">{page.pricingLead}</p>
            <PriceLadder />
            <p className="mt-8 max-w-3xl text-lg font-semibold leading-relaxed">
              {howItWorks.footnote}
            </p>
          </section>

          <section aria-labelledby="faq-heading" className="mt-16 max-w-3xl">
            <h2 id="faq-heading" className={heading}>
              Common questions
            </h2>
            <ul className="mt-8 space-y-8">
              {page.faqs.map((item) => (
                <li key={item.question}>
                  <h3 className="font-display text-xl font-extrabold">{item.question}</h3>
                  <p className="mt-2 text-lg leading-relaxed text-muted">{item.answer}</p>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="packs-heading" className="mt-16 max-w-3xl">
            <h2 id="packs-heading" className={heading}>
              {starterPacks.crossTitle}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">{starterPacks.crossLead}</p>
            <ul className="mt-4 space-y-2 text-lg">
              <li>
                <Link href={starterPacks.path} className={textLink}>
                  {starterPacks.crossHubLabel}
                </Link>
              </li>
              {siblings.map((item) => (
                <li key={item.path}>
                  <Link href={item.path} className={textLink}>
                    {item.navLabel}: {item.headline}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="consulting-heading" className="mt-16 max-w-3xl">
            <h2 id="consulting-heading" className={heading}>
              Local tech and AI consulting
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              This starter pack is the AI side of the work, for this kind of business in Danville and the Tri-Valley. If the computers, accounts, or tools are the problem, that is tech consulting.
            </p>
            <ul className="mt-4 space-y-2 text-lg">
              <li>
                <Link href="/ai" className={textLink}>
                  AI consulting for local businesses
                </Link>
              </li>
              <li>
                <Link href="/tech" className={textLink}>
                  Tech consulting for local businesses
                </Link>
              </li>
            </ul>
          </section>

          <section aria-labelledby="nearby-heading" className="mt-16 max-w-3xl">
            <h2 id="nearby-heading" className={heading}>
              {page.nearbyTitle}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">{page.nearbyLead}</p>
            <ul className="mt-4 space-y-2 text-lg">
              {aiHelpTowns.map((town) => (
                <li key={town.slug}>
                  <Link href={town.path} className={textLink}>
                    {town.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="website-heading" className="mt-16 max-w-3xl">
            <h2 id="website-heading" className={heading}>
              {websiteCta.title}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">{websiteCta.body}</p>
            <p className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link href={websitesPage.path} className={textLink}>
                {websiteCta.pageLabel}
              </Link>
              <Link href={websiteContactHref} className={textLink}>
                {websiteCta.contactLabel}
              </Link>
            </p>
          </section>

          <section
            aria-labelledby="book-heading"
            className="mt-16 max-w-3xl rounded-3xl border border-line bg-canvas-deep px-5 py-8 sm:px-8"
          >
            <h2 id="book-heading" className={heading}>
              {contact.title}
            </h2>
            <p className="mt-4 text-lg leading-relaxed">{page.ctaBody}</p>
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
