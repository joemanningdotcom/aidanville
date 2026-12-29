import Link from "next/link";
import { contact, hero, site } from "@/config/site";
import { startPage } from "@/config/start";
import { startJsonLd } from "@/lib/start-jsonld";

const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-canvas";

const textLink = `rounded-md font-semibold underline underline-offset-4 ${focusRing}`;

const heading = "font-display text-3xl font-extrabold tracking-tight sm:text-4xl";

export function StartPage() {
  const jsonLd = JSON.stringify(startJsonLd()).replaceAll("<", "\\u003c");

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
                <span aria-current="page">{startPage.crumb}</span>
              </li>
            </ol>
          </nav>

          <header className="mt-6 max-w-3xl">
            <p className="font-display text-sm font-extrabold uppercase tracking-[0.16em]">
              {startPage.eyebrow}
            </p>
            <h1 className="mt-3 font-display text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl">
              {startPage.headline}
            </h1>
            {startPage.intro.map((paragraph) => (
              <p key={paragraph} className="mt-4 text-lg leading-relaxed">
                {paragraph}
              </p>
            ))}
          </header>

          <section aria-labelledby="chooser-heading" className="mt-16">
            <h2 id="chooser-heading" className={heading}>
              {startPage.chooserTitle}
            </h2>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted">{startPage.chooserLead}</p>
            <ul className="mt-8 grid gap-4 md:grid-cols-2">
              {startPage.cards.map((card) => (
                <li key={card.title} className="rounded-3xl border border-line bg-card px-5 py-6 sm:px-6">
                  <h3 className="font-display text-xl font-extrabold">{card.title}</h3>
                  <p className="mt-2 text-lg leading-relaxed text-muted">{card.body}</p>
                  <p className="mt-4">
                    <Link href={card.href} className={textLink}>
                      {card.label}
                    </Link>
                  </p>
                </li>
              ))}
            </ul>
            <div className="mt-8 max-w-3xl rounded-3xl border border-line bg-canvas-deep px-5 py-6 sm:px-6">
              <h3 className="font-display text-xl font-extrabold">{startPage.unsureTitle}</h3>
              <p className="mt-2 text-lg leading-relaxed text-muted">{startPage.unsureBody}</p>
              <p className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link href={startPage.contactHref} className={`btn-solid text-lg ${focusRing}`}>
                  {hero.cta}
                </Link>
                <Link href={startPage.chatHref} className={textLink}>
                  Ask the chat
                </Link>
              </p>
            </div>
          </section>

          <section aria-labelledby="automation-heading" className="mt-16 max-w-3xl">
            <h2 id="automation-heading" className={heading}>
              {startPage.automationTitle}
            </h2>
            <p className="mt-4 text-lg leading-relaxed">{startPage.automationLead}</p>
            <p className="mt-4 text-lg leading-relaxed text-muted">{startPage.automationBody}</p>
            <h3 className="mt-8 font-display text-2xl font-extrabold">{startPage.examplesTitle}</h3>
            <ul className="mt-6 space-y-6">
              {startPage.examples.map((example) => (
                <li key={example.title}>
                  <h4 className="font-display text-xl font-extrabold">{example.title}</h4>
                  <p className="mt-2 text-lg leading-relaxed text-muted">{example.body}</p>
                  <p className="mt-2">
                    <Link href={example.href} className={textLink}>
                      {example.source}
                    </Link>
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="compare-heading" className="mt-16">
            <h2 id="compare-heading" className={heading}>
              {startPage.compareTitle}
            </h2>

            <h3 className="mt-8 font-display text-2xl font-extrabold">{startPage.setupCompareTitle}</h3>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[36rem] border-collapse text-left">
                <caption className="sr-only">{startPage.setupCompareTitle}</caption>
                <thead>
                  <tr className="border-b border-line">
                    <th scope="col" className="px-3 py-3 font-display text-base font-extrabold">
                      Detail
                    </th>
                    <th scope="col" className="px-3 py-3 font-display text-base font-extrabold">
                      Quick Win
                    </th>
                    <th scope="col" className="px-3 py-3 font-display text-base font-extrabold">
                      Full Setup
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {startPage.setupRows.map((row) => (
                    <tr key={row.label} className="border-b border-line align-top">
                      <th scope="row" className="px-3 py-3 font-semibold">
                        {row.label}
                      </th>
                      <td className="px-3 py-3 text-lg leading-relaxed text-muted">{row.quickWin}</td>
                      <td className="px-3 py-3 text-lg leading-relaxed text-muted">{row.fullSetup}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="mt-10 font-display text-2xl font-extrabold">{startPage.careCompareTitle}</h3>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[36rem] border-collapse text-left">
                <caption className="sr-only">{startPage.careCompareTitle}</caption>
                <thead>
                  <tr className="border-b border-line">
                    <th scope="col" className="px-3 py-3 font-display text-base font-extrabold">
                      Detail
                    </th>
                    <th scope="col" className="px-3 py-3 font-display text-base font-extrabold">
                      Care
                    </th>
                    <th scope="col" className="px-3 py-3 font-display text-base font-extrabold">
                      Care Plus
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {startPage.careRows.map((row) => (
                    <tr key={row.label} className="border-b border-line align-top">
                      <th scope="row" className="px-3 py-3 font-semibold">
                        {row.label}
                      </th>
                      <td className="px-3 py-3 text-lg leading-relaxed text-muted">{row.care}</td>
                      <td className="px-3 py-3 text-lg leading-relaxed text-muted">{row.carePlus}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="mt-10 font-display text-2xl font-extrabold">{startPage.alsoTitle}</h3>
            <ul className="mt-4 max-w-3xl list-disc space-y-3 pl-5 text-lg leading-relaxed text-muted">
              {startPage.also.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="honest-heading" className="mt-16 max-w-3xl">
            <h2 id="honest-heading" className={heading}>
              {startPage.honestTitle}
            </h2>
            <ul className="mt-6 list-disc space-y-3 pl-5 text-lg leading-relaxed">
              {startPage.honest.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="faq-heading" className="mt-16 max-w-3xl">
            <h2 id="faq-heading" className={heading}>
              Common questions
            </h2>
            <ul className="mt-8 space-y-8">
              {startPage.faqs.map((item) => (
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
              {startPage.ctaTitle}
            </h2>
            <p className="mt-4 text-lg leading-relaxed">{startPage.ctaBody}</p>
            <p className="mt-4 text-lg leading-relaxed text-muted">{contact.intro}</p>
            <p className="mt-6">
              <Link href={startPage.contactHref} className={`btn-solid text-lg ${focusRing}`}>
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
