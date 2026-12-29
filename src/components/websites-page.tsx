import Link from "next/link";
import { contact, hero, site } from "@/config/site";
import { websitesPage } from "@/config/websites";
import { websitesJsonLd } from "@/lib/websites-jsonld";
import { PriceLadder } from "@/components/price-ladder";

const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-canvas";

const textLink = `rounded-md font-semibold underline underline-offset-4 ${focusRing}`;

const heading = "font-display text-3xl font-extrabold tracking-tight sm:text-4xl";

export function WebsitesPage() {
  const jsonLd = JSON.stringify(websitesJsonLd()).replaceAll("<", "\\u003c");

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <article className="px-5 py-12 sm:px-8 md:py-16">
        <div className="mx-auto w-full max-w-6xl">
          <header className="max-w-3xl">
            <p className="font-display text-sm font-extrabold uppercase tracking-[0.16em]">
              {websitesPage.eyebrow}
            </p>
            <h1 className="mt-3 font-display text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl">
              {websitesPage.headline}
            </h1>
            <p className="mt-6 border-l-4 border-gold pl-4 text-xl font-semibold leading-snug">
              {websitesPage.pitch}
            </p>
            {websitesPage.intro.map((paragraph) => (
              <p key={paragraph} className="mt-4 text-lg leading-relaxed">
                {paragraph}
              </p>
            ))}
            <p className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link href={websitesPage.contactHref} className={`btn-solid text-lg ${focusRing}`}>
                {hero.cta}
              </Link>
              <Link href={websitesPage.demosHref} className={textLink}>
                {websitesPage.demosLabel}
              </Link>
            </p>
          </header>

          <section aria-labelledby="who-heading" className="mt-16 max-w-3xl">
            <h2 id="who-heading" className={heading}>
              {websitesPage.whoTitle}
            </h2>
            <ul className="mt-6 list-disc space-y-3 pl-5 text-lg leading-relaxed">
              {websitesPage.who.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="included-heading" className="mt-16 max-w-3xl">
            <h2 id="included-heading" className={heading}>
              {websitesPage.includedTitle}
            </h2>
            <ul className="mt-6 list-disc space-y-3 pl-5 text-lg leading-relaxed">
              {websitesPage.included.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="care-heading" className="mt-16 max-w-3xl">
            <h2 id="care-heading" className={heading}>
              {websitesPage.careTitle}
            </h2>
            <p className="mt-4 text-lg leading-relaxed">{websitesPage.careLead}</p>
            <ul className="mt-6 list-disc space-y-3 pl-5 text-lg leading-relaxed">
              {websitesPage.care.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="scope-heading" className="mt-16 max-w-3xl">
            <h2 id="scope-heading" className={heading}>
              {websitesPage.scopeTitle}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">{websitesPage.scopeLead}</p>
            <ul className="mt-6 list-disc space-y-3 pl-5 text-lg leading-relaxed">
              {websitesPage.outOfScope.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <ul className="mt-6 space-y-3 text-lg leading-relaxed">
              {websitesPage.notes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="process-heading" className="mt-16 max-w-3xl">
            <h2 id="process-heading" className={heading}>
              {websitesPage.processTitle}
            </h2>
            <ol className="mt-8 space-y-4">
              {websitesPage.steps.map((step, index) => (
                <li key={step.title} className="rounded-3xl border border-line bg-card px-5 py-6 sm:px-6">
                  <h3 className="font-display text-xl font-extrabold">
                    <span aria-hidden="true">{index + 1}. </span>
                    {step.title}
                  </h3>
                  <p className="mt-2 text-lg leading-relaxed text-muted">{step.body}</p>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="pricing-heading" className="mt-16">
            <h2 id="pricing-heading" className={heading}>
              {websitesPage.pricingTitle}
            </h2>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted">{websitesPage.pricingLead}</p>
            <PriceLadder />
          </section>

          <section aria-labelledby="faq-heading" className="mt-16 max-w-3xl">
            <h2 id="faq-heading" className={heading}>
              Common questions
            </h2>
            <ul className="mt-8 space-y-8">
              {websitesPage.faqs.map((item) => (
                <li key={item.question}>
                  <h3 className="font-display text-xl font-extrabold">{item.question}</h3>
                  <p className="mt-2 text-lg leading-relaxed text-muted">{item.answer}</p>
                </li>
              ))}
            </ul>
          </section>

          <section
            aria-labelledby="book-heading"
            className="mt-16 max-w-3xl rounded-3xl border border-line bg-canvas-deep px-5 py-8 sm:px-8"
          >
            <h2 id="book-heading" className={heading}>
              {websitesPage.ctaTitle}
            </h2>
            <p className="mt-4 text-lg leading-relaxed">{websitesPage.ctaBody}</p>
            <p className="mt-4 text-lg leading-relaxed text-muted">{contact.intro}</p>
            <p className="mt-6">
              <Link href={websitesPage.contactHref} className={`btn-solid text-lg ${focusRing}`}>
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
