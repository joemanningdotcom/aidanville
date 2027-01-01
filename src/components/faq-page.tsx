import Link from "next/link";
import { faqPage } from "@/config/faq";
import { faqJsonLd } from "@/lib/faq-jsonld";

const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-canvas";

const textLink = `rounded-md font-semibold underline underline-offset-4 ${focusRing}`;

const heading = "font-display text-3xl font-extrabold tracking-tight sm:text-4xl";

export function FaqPage() {
  const jsonLd = JSON.stringify(faqJsonLd()).replaceAll("<", "\\u003c");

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
                <span aria-current="page">{faqPage.crumb}</span>
              </li>
            </ol>
          </nav>

          <header className="mt-6 max-w-3xl">
            <p className="font-display text-sm font-extrabold uppercase tracking-[0.16em]">
              {faqPage.eyebrow}
            </p>
            <h1 className="mt-3 font-display text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl">
              {faqPage.headline}
            </h1>
            <p className="mt-5 text-lg leading-relaxed">{faqPage.intro}</p>
          </header>

          {faqPage.groups.map((group) => (
            <section key={group.id} aria-labelledby={`${group.id}-heading`} className="mt-16 max-w-3xl">
              <h2 id={`${group.id}-heading`} className={heading}>
                {group.title}
              </h2>
              <ul className="mt-8 space-y-8">
                {group.items.map((item) => (
                  <li key={item.question}>
                    <h3 className="font-display text-xl font-extrabold">{item.question}</h3>
                    <p className="mt-2 text-lg leading-relaxed text-muted">{item.answer}</p>
                    <p className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
                      {item.links.map((link) => (
                        <Link key={link.href + link.label} href={link.href} className={textLink}>
                          {link.label}
                        </Link>
                      ))}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </article>
    </>
  );
}
