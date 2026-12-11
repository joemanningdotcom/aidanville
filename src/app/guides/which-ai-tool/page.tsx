import type { Metadata } from "next";
import Link from "next/link";
import { aiTimeSaver } from "@/config/ai-time-saver";
import { contact, site } from "@/config/site";
import {
  aiToolJobs,
  aiTools,
  whichAiTool,
  whichAiToolFaqs,
  whichAiToolUrl,
} from "@/config/which-ai-tool";

const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-canvas";

const socialTitle = `${whichAiTool.title} · ${site.name}`;

export const metadata: Metadata = {
  title: whichAiTool.title,
  description: whichAiTool.description,
  alternates: { canonical: whichAiToolUrl },
  openGraph: {
    type: "article",
    url: whichAiToolUrl,
    siteName: site.name,
    title: socialTitle,
    description: whichAiTool.description,
    locale: "en_US",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${site.name} — ${site.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: socialTitle,
    description: whichAiTool.description,
    images: ["/twitter-image"],
  },
};

function faqPageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: whichAiToolFaqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export default function WhichAiToolPage() {
  const jsonLd = JSON.stringify(faqPageJsonLd()).replaceAll("<", "\\u003c");

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <article className="px-5 py-12 sm:px-8 md:py-16">
        <div className="mx-auto w-full max-w-6xl">
          <header className="max-w-3xl">
            <p className="font-display text-sm font-extrabold uppercase tracking-[0.16em]">
              {whichAiTool.eyebrow}
            </p>
            <h1 className="mt-3 font-display text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl">
              {whichAiTool.title}
            </h1>
            <p className="mt-5 text-lg leading-relaxed md:text-xl">{whichAiTool.lede}</p>
            <p className="mt-4 text-lg leading-relaxed">{whichAiTool.second}</p>
            <p className="mt-4 text-lg font-semibold leading-relaxed">{whichAiTool.positioning}</p>
          </header>

          <aside className="mt-8 max-w-3xl rounded-3xl border border-line bg-card px-5 py-5">
            <p className="font-display text-sm font-extrabold uppercase tracking-[0.16em]">
              {aiTimeSaver.guideCallout.kicker}
            </p>
            <p className="mt-2 font-display text-xl font-extrabold leading-snug">
              <Link
                href={aiTimeSaver.path}
                className={`rounded-md underline-offset-4 hover:underline ${focusRing}`}
              >
                {aiTimeSaver.title}
              </Link>
            </p>
            <p className="mt-2 leading-relaxed text-muted">{aiTimeSaver.guideCallout.body}</p>
          </aside>

          <nav className="mt-8 max-w-3xl" aria-label="On this page">
            <ul className="flex flex-wrap gap-x-4 gap-y-2 text-base font-semibold">
              <li>
                <a href="#compare" className={`rounded-md underline underline-offset-4 ${focusRing}`}>
                  {whichAiTool.tableTitle}
                </a>
              </li>
              {aiTools.map((tool) => (
                <li key={tool.id}>
                  <a
                    href={`#${tool.id}`}
                    className={`rounded-md underline underline-offset-4 ${focusRing}`}
                  >
                    {tool.name}
                  </a>
                </li>
              ))}
              <li>
                <a href="#faq" className={`rounded-md underline underline-offset-4 ${focusRing}`}>
                  {whichAiTool.faqTitle}
                </a>
              </li>
            </ul>
          </nav>

          <section id="compare" className="scroll-mt-24 mt-14">
            <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              {whichAiTool.tableTitle}
            </h2>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted">{whichAiTool.tableIntro}</p>
            <p className="mt-3 text-sm text-muted sm:hidden">{whichAiTool.swipeHint}</p>
            <div className="mt-6 overflow-x-auto rounded-3xl border border-line bg-card">
              <table className="w-full min-w-[52rem] border-separate border-spacing-0 text-left text-sm leading-snug">
                <caption className="sr-only">{whichAiTool.tableCaption}</caption>
                <thead>
                  <tr>
                    <th
                      scope="col"
                      className="sticky left-0 z-10 border-b border-r border-line bg-canvas-deep px-4 py-3 font-display text-base font-extrabold"
                    >
                      Job
                    </th>
                    {aiTools.map((tool) => (
                      <th
                        key={tool.id}
                        scope="col"
                        className="min-w-40 border-b border-line bg-canvas-deep px-4 py-3 font-display text-base font-extrabold"
                      >
                        {tool.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {aiToolJobs.map((row) => (
                    <tr key={row.job}>
                      <th
                        scope="row"
                        className="sticky left-0 z-10 border-b border-r border-line bg-card px-4 py-3 align-top font-display font-extrabold"
                      >
                        {row.job}
                      </th>
                      {aiTools.map((tool) => (
                        <td
                          key={tool.id}
                          className="border-b border-line px-4 py-3 align-top text-muted"
                        >
                          {row.notes[tool.id]}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="mt-16 max-w-3xl" aria-labelledby="tools-heading">
            <h2
              id="tools-heading"
              className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl"
            >
              {whichAiTool.toolsTitle}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">{whichAiTool.toolsIntro}</p>
            <div className="mt-8 space-y-4">
              {aiTools.map((tool) => (
                <section
                  key={tool.id}
                  id={tool.id}
                  className="scroll-mt-24 rounded-3xl border border-line bg-card px-5 py-6 sm:px-6"
                >
                  <h3 className="font-display text-2xl font-extrabold">{tool.name}</h3>
                  <p className="mt-4 font-semibold">Best at</p>
                  <p className="mt-1 leading-relaxed text-muted">{tool.bestAt}</p>
                  <p className="mt-4 font-semibold">Who it fits</p>
                  <p className="mt-1 leading-relaxed text-muted">{tool.fits}</p>
                  <p className="mt-4 font-semibold">A plain-English tip</p>
                  <p className="mt-1 leading-relaxed text-muted">{tool.tip}</p>
                </section>
              ))}
            </div>
          </section>

          <section id="faq" className="scroll-mt-24 mt-16 max-w-3xl" aria-labelledby="faq-heading">
            <h2 id="faq-heading" className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              {whichAiTool.faqTitle}
            </h2>
            <div className="mt-8 space-y-8">
              {whichAiToolFaqs.map((item) => (
                <div key={item.question}>
                  <h3 className="font-display text-xl font-extrabold">{item.question}</h3>
                  <p className="mt-2 text-lg leading-relaxed text-muted">{item.answer}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-16 max-w-3xl rounded-3xl border border-line bg-canvas-deep px-5 py-8 sm:px-8">
            <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              {whichAiTool.cta.title}
            </h2>
            <p className="mt-4 text-lg leading-relaxed">{whichAiTool.cta.body}</p>
            <p className="mt-6">
              <Link href={whichAiTool.cta.href} className={`btn-solid text-lg ${focusRing}`}>
                {whichAiTool.cta.button}
              </Link>
            </p>
            <p className="mt-4 text-muted">{whichAiTool.cta.note}</p>
            <p className="mt-2">
              <Link
                href={aiTimeSaver.path}
                className={`rounded-md font-semibold underline underline-offset-4 ${focusRing}`}
              >
                {aiTimeSaver.title}
              </Link>
            </p>
            <p className="mt-2 text-muted">
              {contact.mailtoLead}{" "}
              <a
                href={`mailto:${site.email}`}
                className={`font-semibold underline underline-offset-4 ${focusRing} rounded-md`}
              >
                {site.email}
              </a>
            </p>
          </section>
        </div>
      </article>
    </>
  );
}
