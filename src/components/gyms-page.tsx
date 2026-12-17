import Link from "next/link";
import { aiHelpTowns } from "@/config/ai-help";
import { gyms } from "@/config/gyms";
import { contact, hero, howItWorks, site } from "@/config/site";
import { gymsJsonLd } from "@/lib/gyms-jsonld";
import { PriceLadder } from "@/components/price-ladder";

const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-canvas";

const textLink = `rounded-md font-semibold underline underline-offset-4 ${focusRing}`;

const heading = "font-display text-3xl font-extrabold tracking-tight sm:text-4xl";

export function GymsPage() {
  const jsonLd = JSON.stringify(gymsJsonLd()).replaceAll("<", "\\u003c");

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
                <span aria-current="page">{gyms.crumb}</span>
              </li>
            </ol>
          </nav>

          <header className="mt-6 max-w-3xl">
            <p className="font-display text-sm font-extrabold uppercase tracking-[0.16em]">
              {gyms.eyebrow}
            </p>
            <h1 className="mt-3 font-display text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl">
              {gyms.headline}
            </h1>
            <p className="mt-6 border-l-4 border-gold pl-4 text-xl font-semibold leading-snug">
              {gyms.pitch}
            </p>
            {gyms.intro.map((paragraph) => (
              <p key={paragraph} className="mt-4 text-lg leading-relaxed">
                {paragraph}
              </p>
            ))}
          </header>

          <section aria-labelledby="automate-heading" className="mt-14 max-w-3xl">
            <h2 id="automate-heading" className={heading}>
              {gyms.automateTitle}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">{gyms.automateLead}</p>
            <ol className="mt-8 space-y-4">
              {gyms.automations.map((item, index) => (
                <li key={item.title} className="rounded-3xl border border-line bg-card px-5 py-6 sm:px-6">
                  <h3 className="font-display text-xl font-extrabold">
                    <span aria-hidden="true">{index + 1}. </span>
                    {item.title}
                  </h3>
                  <p className="mt-2 text-lg leading-relaxed text-muted">{item.body}</p>
                </li>
              ))}
            </ol>
            <div className="mt-4 rounded-3xl border border-line bg-canvas-deep px-5 py-6 sm:px-6">
              <h3 className="font-display text-xl font-extrabold">{gyms.botTitle}</h3>
              <p className="mt-2 text-lg leading-relaxed text-muted">{gyms.botBody}</p>
            </div>
          </section>

          <section aria-labelledby="tools-heading" className="mt-16 max-w-3xl">
            <h2 id="tools-heading" className={heading}>
              {gyms.toolsTitle}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">{gyms.toolsLead}</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {gyms.tools.map((tool) => (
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
              {gyms.valueTitle}
            </h2>
            {gyms.value.map((paragraph) => (
              <p key={paragraph} className="mt-4 text-lg leading-relaxed">
                {paragraph}
              </p>
            ))}
          </section>

          <section aria-labelledby="pricing-heading" className="mt-16">
            <h2 id="pricing-heading" className={heading}>
              {gyms.pricingTitle}
            </h2>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted">{gyms.pricingLead}</p>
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
              {gyms.faqs.map((item) => (
                <li key={item.question}>
                  <h3 className="font-display text-xl font-extrabold">{item.question}</h3>
                  <p className="mt-2 text-lg leading-relaxed text-muted">{item.answer}</p>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="nearby-heading" className="mt-16 max-w-3xl">
            <h2 id="nearby-heading" className={heading}>
              {gyms.nearbyTitle}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">{gyms.nearbyLead}</p>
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

          <section
            aria-labelledby="book-heading"
            className="mt-16 max-w-3xl rounded-3xl border border-line bg-canvas-deep px-5 py-8 sm:px-8"
          >
            <h2 id="book-heading" className={heading}>
              {contact.title}
            </h2>
            <p className="mt-4 text-lg leading-relaxed">{gyms.ctaBody}</p>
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
