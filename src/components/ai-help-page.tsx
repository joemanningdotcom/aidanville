import Link from "next/link";
import {
  aiHelpHub,
  aiHelpSections,
  aiHelpTowns,
  aiHelpUrl,
  type AiHelpBlock,
  type AiHelpTown,
} from "@/config/ai-help";
import { aiTimeSaver } from "@/config/ai-time-saver";
import { contact, hero, howItWorks, site, websiteContactHref } from "@/config/site";
import { websiteCta, websitesPage } from "@/config/websites";
import { PriceLadder } from "@/components/price-ladder";
import { whichAiTool } from "@/config/which-ai-tool";
import { aiHelpCrumbs, aiHelpJsonLd } from "@/lib/ai-help-jsonld";

const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-canvas";

const textLink = `rounded-md font-semibold underline underline-offset-4 ${focusRing}`;

const heading = "font-display text-3xl font-extrabold tracking-tight sm:text-4xl";

function JsonLd({ data }: { data: unknown }) {
  const jsonLd = JSON.stringify(data).replaceAll("<", "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />;
}

function crumbHref(path: string): string {
  if (path === site.canonicalUrl) return "/";
  return path;
}

function Breadcrumbs({ crumbs }: { crumbs: readonly { name: string; path: string }[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-semibold">
        {crumbs.map((crumb, index) => {
          const current = index === crumbs.length - 1;
          return (
            <li key={crumb.path} className="flex items-center gap-2">
              {index > 0 ? (
                <span aria-hidden="true" className="text-muted">
                  /
                </span>
              ) : null}
              {current ? (
                <span aria-current="page">{crumb.name}</span>
              ) : (
                <Link href={crumbHref(crumb.path)} className={textLink}>
                  {crumb.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

function BlockList({
  items,
  ordered = false,
}: {
  items: readonly AiHelpBlock[];
  ordered?: boolean;
}) {
  const listClass = "mt-8 space-y-4";
  const itemClass = "rounded-3xl border border-line bg-card px-5 py-6 sm:px-6";

  if (ordered) {
    return (
      <ol className={listClass}>
        {items.map((item, index) => (
          <li key={item.title} className={itemClass}>
            <h3 className="font-display text-xl font-extrabold">
              <span aria-hidden="true">{index + 1}. </span>
              {item.title}
            </h3>
            <p className="mt-2 text-lg leading-relaxed text-muted">{item.body}</p>
          </li>
        ))}
      </ol>
    );
  }

  return (
    <ul className={listClass}>
      {items.map((item) => (
        <li key={item.title} className={itemClass}>
          <h3 className="font-display text-xl font-extrabold">{item.title}</h3>
          <p className="mt-2 text-lg leading-relaxed text-muted">{item.body}</p>
        </li>
      ))}
    </ul>
  );
}

function RelatedLinks({ lead }: { lead: string }) {
  return (
    <section aria-labelledby="before-heading" className="mt-16 max-w-3xl">
      <h2 id="before-heading" className={heading}>
        {aiHelpSections.before}
      </h2>
      <p className="mt-4 text-lg leading-relaxed text-muted">{lead}</p>
      <ul className="mt-4 space-y-2 text-lg">
        <li>
          <Link href={aiTimeSaver.path} className={textLink}>
            {aiTimeSaver.title}
          </Link>
        </li>
        <li>
          <Link href={whichAiTool.path} className={textLink}>
            {whichAiTool.title}
          </Link>
        </li>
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
  );
}

function BookChat({ body }: { body: string }) {
  return (
    <section
      aria-labelledby="book-heading"
      className="mt-16 max-w-3xl rounded-3xl border border-line bg-canvas-deep px-5 py-8 sm:px-8"
    >
      <h2 id="book-heading" className={heading}>
        {contact.title}
      </h2>
      <p className="mt-4 text-lg leading-relaxed">{body}</p>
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
  );
}

export function AiHelpTownPage({ town }: { town: AiHelpTown }) {
  const url = aiHelpUrl(town.path);
  const jsonLd = aiHelpJsonLd({
    url,
    description: town.description,
    areaServed: town.areaServed,
    faqs: town.faqs,
    crumbs: aiHelpCrumbs(town.name, town.path),
  });
  const others = aiHelpTowns.filter((item) => item.slug !== town.slug);

  return (
    <>
      <JsonLd data={jsonLd} />
      <article className="px-5 py-12 sm:px-8 md:py-16">
        <div className="mx-auto w-full max-w-6xl">
          <Breadcrumbs crumbs={aiHelpCrumbs(town.name, town.path)} />
          <header className="mt-6 max-w-3xl">
            <p className="font-display text-sm font-extrabold uppercase tracking-[0.16em]">
              {town.eyebrow}
            </p>
            <h1 className="mt-3 font-display text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl">
              {town.title}
            </h1>
            {town.intro.map((paragraph, index) => (
              <p
                key={paragraph}
                className={
                  index === 0
                    ? "mt-5 text-lg leading-relaxed md:text-xl"
                    : "mt-4 text-lg leading-relaxed"
                }
              >
                {paragraph}
              </p>
            ))}
          </header>

          <section aria-labelledby="automate-heading" className="mt-14 max-w-3xl">
            <h2 id="automate-heading" className={heading}>
              {aiHelpSections.automate}
            </h2>
            <BlockList items={town.automations} />
          </section>

          <section aria-labelledby="how-heading" className="mt-16 max-w-3xl">
            <h2 id="how-heading" className={heading}>
              {aiHelpSections.how}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">{town.howLead}</p>
            <BlockList items={town.steps} ordered />
          </section>

          <section aria-labelledby="pricing-heading" className="mt-16">
            <h2 id="pricing-heading" className={heading}>
              {aiHelpSections.pricing}
            </h2>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted">{town.pricingLead}</p>
            <PriceLadder />
            <p className="mt-8 max-w-3xl text-lg font-semibold leading-relaxed">{howItWorks.footnote}</p>
          </section>

          <section aria-labelledby="faq-heading" className="mt-16 max-w-3xl">
            <h2 id="faq-heading" className={heading}>
              {aiHelpSections.faq}
            </h2>
            <ul className="mt-8 space-y-8">
              {town.faqs.map((item) => (
                <li key={item.question}>
                  <h3 className="font-display text-xl font-extrabold">{item.question}</h3>
                  <p className="mt-2 text-lg leading-relaxed text-muted">{item.answer}</p>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="nearby-heading" className="mt-16 max-w-3xl">
            <h2 id="nearby-heading" className={heading}>
              {aiHelpSections.nearby}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">{town.nearbyLead}</p>
            {"niche" in town && town.niche ? (
              <p className="mt-4 text-lg leading-relaxed">
                {town.niche.before}{" "}
                <Link href={town.niche.href} className={textLink}>
                  {town.niche.label}
                </Link>{" "}
                {town.niche.after}
              </p>
            ) : null}
            <p className="mt-4 text-lg leading-relaxed">
              Remodelers, builders, and trades can read{" "}
              <Link href="/for/contractors" className={textLink}>
                No Estimate Left Behind
              </Link>
              .
            </p>
            <ul className="mt-4 space-y-2 text-lg">
              {others.map((other) => (
                <li key={other.slug}>
                  <Link href={other.path} className={textLink}>
                    {other.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={aiHelpHub.path} className={textLink}>
                  {aiHelpHub.title}
                </Link>
              </li>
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

          <RelatedLinks lead={town.relatedLead} />
          <BookChat body={town.ctaBody} />
        </div>
      </article>
    </>
  );
}

export function AiHelpHubPage() {
  const url = aiHelpUrl(aiHelpHub.path);
  const jsonLd = aiHelpJsonLd({
    url,
    description: aiHelpHub.description,
    areaServed: aiHelpHub.areaServed,
    crumbs: aiHelpCrumbs(),
  });

  return (
    <>
      <JsonLd data={jsonLd} />
      <article className="px-5 py-12 sm:px-8 md:py-16">
        <div className="mx-auto w-full max-w-6xl">
          <Breadcrumbs crumbs={aiHelpCrumbs()} />
          <header className="mt-6 max-w-3xl">
            <p className="font-display text-sm font-extrabold uppercase tracking-[0.16em]">
              {aiHelpHub.eyebrow}
            </p>
            <h1 className="mt-3 font-display text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl">
              {aiHelpHub.title}
            </h1>
            {aiHelpHub.intro.map((paragraph, index) => (
              <p
                key={paragraph}
                className={
                  index === 0
                    ? "mt-5 text-lg leading-relaxed md:text-xl"
                    : "mt-4 text-lg leading-relaxed"
                }
              >
                {paragraph}
              </p>
            ))}
          </header>

          <section aria-labelledby="towns-heading" className="mt-14">
            <h2 id="towns-heading" className={heading}>
              {aiHelpSections.towns}
            </h2>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted">{aiHelpHub.townsLead}</p>
            <ul className="mt-8 grid gap-4 lg:grid-cols-3">
              {aiHelpTowns.map((town) => (
                <li key={town.slug} className="rounded-3xl border border-line bg-card px-5 py-6 sm:px-6">
                  <h3 className="font-display text-2xl font-extrabold">
                    <Link href={town.path} className={textLink}>
                      {town.title}
                    </Link>
                  </h3>
                  <p className="mt-3 text-lg leading-relaxed text-muted">{town.summary}</p>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="also-heading" className="mt-16 max-w-3xl">
            <h2 id="also-heading" className={heading}>
              {aiHelpSections.also}
            </h2>
            <p className="mt-4 text-lg leading-relaxed">{aiHelpHub.also}</p>
          </section>

          <section aria-labelledby="pricing-heading" className="mt-16">
            <h2 id="pricing-heading" className={heading}>
              {aiHelpSections.pricing}
            </h2>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted">{aiHelpHub.pricingLead}</p>
            <PriceLadder />
            <p className="mt-8 max-w-3xl text-lg font-semibold leading-relaxed">{howItWorks.footnote}</p>
          </section>

          <RelatedLinks lead={aiHelpHub.relatedLead} />
          <BookChat body={aiHelpHub.ctaBody} />
        </div>
      </article>
    </>
  );
}
