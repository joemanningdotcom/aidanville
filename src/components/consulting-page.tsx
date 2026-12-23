import Link from "next/link";
import { aiHelpTowns } from "@/config/ai-help";
import { aiConsulting, techConsulting, type ConsultingPage } from "@/config/consulting";
import { starterPackPages, starterPacks } from "@/config/starter-packs";
import { contact, hero, howItWorks, site } from "@/config/site";
import { PriceLadder } from "@/components/price-ladder";

const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-canvas";

const textLink = `rounded-md font-semibold underline underline-offset-4 ${focusRing}`;

const heading = "font-display text-3xl font-extrabold tracking-tight sm:text-4xl";

function consultingJsonLd(page: ConsultingPage) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: page.headline,
        serviceType: page.serviceType,
        description: page.description,
        url: page.url,
        provider: {
          "@type": ["LocalBusiness", "ProfessionalService"],
          name: site.name,
          url: site.canonicalUrl,
          email: site.email,
        },
        areaServed: [
          { "@type": "City", name: "Danville" },
          { "@type": "City", name: "Alamo" },
          { "@type": "City", name: "San Ramon" },
          { "@type": "AdministrativeArea", name: "Tri-Valley" },
        ],
      },
      {
        "@type": "FAQPage",
        url: page.url,
        mainEntity: page.faqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.canonicalUrl },
          { "@type": "ListItem", position: 2, name: page.crumb, item: page.url },
        ],
      },
    ],
  };
}

export function ConsultingPageView({ page }: { page: ConsultingPage }) {
  const jsonLd = JSON.stringify(consultingJsonLd(page)).replaceAll("<", "\\u003c");
  const other = page.path === techConsulting.path ? aiConsulting : techConsulting;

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
              {page.answer}
            </p>
            {page.intro.map((paragraph) => (
              <p key={paragraph} className="mt-4 text-lg leading-relaxed">
                {paragraph}
              </p>
            ))}
          </header>

          <section aria-labelledby="help-heading" className="mt-14 max-w-3xl">
            <h2 id="help-heading" className={heading}>
              {page.helpTitle}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">{page.helpLead}</p>
            <ul className="mt-8 space-y-4">
              {page.help.map((item) => (
                <li key={item.title} className="rounded-3xl border border-line bg-card px-5 py-6 sm:px-6">
                  <h3 className="font-display text-xl font-extrabold">{item.title}</h3>
                  <p className="mt-2 text-lg leading-relaxed text-muted">{item.body}</p>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="who-heading" className="mt-16 max-w-3xl">
            <h2 id="who-heading" className={heading}>
              {page.whoTitle}
            </h2>
            <ul className="mt-6 list-disc space-y-3 pl-5 text-lg leading-relaxed">
              {page.who.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="pricing-heading" className="mt-16">
            <h2 id="pricing-heading" className={heading}>
              {page.pricingTitle}
            </h2>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted">{page.pricingLead}</p>
            {page.showPriceLadder ? (
              <>
                <PriceLadder />
                <p className="mt-8 max-w-3xl text-lg font-semibold leading-relaxed">
                  {howItWorks.footnote}
                </p>
              </>
            ) : null}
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

          <section aria-labelledby="related-heading" className="mt-16 max-w-3xl">
            <h2 id="related-heading" className={heading}>
              Related pages
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">{page.relatedLead}</p>
            <ul className="mt-4 space-y-2 text-lg">
              <li>
                <Link href={other.path} className={textLink}>
                  {other.headline}
                </Link>
              </li>
              <li>
                <Link href="/ai-help" className={textLink}>
                  AI help for small businesses in the Tri-Valley
                </Link>
              </li>
              {aiHelpTowns.map((town) => (
                <li key={town.slug}>
                  <Link href={town.path} className={textLink}>
                    {town.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={starterPacks.path} className={textLink}>
                  {starterPacks.title}
                </Link>
              </li>
              {starterPackPages.map((item) => (
                <li key={item.path}>
                  <Link href={item.path} className={textLink}>
                    {item.navLabel}: {item.headline}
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
