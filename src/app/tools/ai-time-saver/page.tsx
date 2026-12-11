import type { Metadata } from "next";
import Link from "next/link";
import { TimeSaver } from "@/components/time-saver";
import { aiTimeSaver, aiTimeSaverUrl, timeSaverChores } from "@/config/ai-time-saver";
import { contact, site } from "@/config/site";
import { whichAiTool } from "@/config/which-ai-tool";

const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-canvas";

const socialTitle = `${aiTimeSaver.title} · ${site.name}`;

export const metadata: Metadata = {
  title: aiTimeSaver.title,
  description: aiTimeSaver.description,
  alternates: { canonical: aiTimeSaverUrl },
  openGraph: {
    type: "website",
    url: aiTimeSaverUrl,
    siteName: site.name,
    title: socialTitle,
    description: aiTimeSaver.description,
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
    description: aiTimeSaver.description,
    images: ["/twitter-image"],
  },
};

function webApplicationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: aiTimeSaver.title,
    description: aiTimeSaver.description,
    url: aiTimeSaverUrl,
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Time estimate calculator",
    operatingSystem: "Web",
    browserRequirements: "Requires JavaScript. Requires a modern web browser.",
    isAccessibleForFree: true,
    inLanguage: "en-US",
    provider: {
      "@type": "ProfessionalService",
      name: site.name,
      url: site.canonicalUrl,
    },
    areaServed: [...site.areaServed],
    featureList: [
      ...timeSaverChores.map((chore) => `${chore.label}: ${chore.shareLabel} cautious share`),
      "Hours per week and hours per year",
      "Optional dollar value of the hours",
    ],
  };
}

export default function AiTimeSaverPage() {
  const jsonLd = JSON.stringify(webApplicationJsonLd()).replaceAll("<", "\\u003c");

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <article className="px-5 py-12 sm:px-8 md:py-16">
        <div className="mx-auto w-full max-w-6xl">
          <div className="max-w-3xl">
            <header>
              <p className="font-display text-sm font-extrabold uppercase tracking-[0.16em]">
                {aiTimeSaver.eyebrow}
              </p>
              <h1 className="mt-3 font-display text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl">
                {aiTimeSaver.title}
              </h1>
              <p className="mt-5 text-lg leading-relaxed md:text-xl">{aiTimeSaver.lede}</p>
              <p className="mt-4 text-lg leading-relaxed">{aiTimeSaver.second}</p>
              <p className="mt-4 text-lg leading-relaxed">
                <Link
                  href={whichAiTool.path}
                  className={`rounded-md font-semibold underline underline-offset-4 ${focusRing}`}
                >
                  {aiTimeSaver.guideLink}
                </Link>
              </p>
            </header>

            <section aria-labelledby="shares-heading" className="mt-12">
              <h2
                id="shares-heading"
                className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl"
              >
                {aiTimeSaver.methodTitle}
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted">{aiTimeSaver.methodIntro}</p>
              <dl className="mt-6 grid gap-3 sm:grid-cols-2">
                {timeSaverChores.map((chore) => (
                  <div key={chore.id} className="rounded-3xl border border-line bg-card px-4 py-4">
                    <dt className="font-display text-lg font-extrabold">{chore.label}</dt>
                    <dd className="mt-1 text-muted">
                      <span className="font-semibold text-ink">{chore.shareLabel}</span> of these hours
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 leading-relaxed text-muted">{aiTimeSaver.methodNote}</p>
              <p className="mt-2 leading-relaxed text-muted">{aiTimeSaver.weeksNote}</p>
            </section>

            <noscript>
              <p className="mt-8 rounded-3xl border border-line bg-card px-5 py-5 text-lg leading-relaxed">
                {aiTimeSaver.noscript}
              </p>
            </noscript>

            <TimeSaver />

            <section className="mt-16 rounded-3xl border border-line bg-canvas-deep px-5 py-8 sm:px-8">
              <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                {aiTimeSaver.cta.title}
              </h2>
              <p className="mt-4 text-lg leading-relaxed">{aiTimeSaver.cta.body}</p>
              <p className="mt-6">
                <Link href={aiTimeSaver.cta.href} className={`btn-solid text-lg ${focusRing}`}>
                  {aiTimeSaver.cta.button}
                </Link>
              </p>
              <p className="mt-4 text-muted">{aiTimeSaver.cta.note}</p>
              <p className="mt-2 text-muted">
                {contact.mailtoLead}{" "}
                <a
                  href={`mailto:${site.email}`}
                  className={`rounded-md font-semibold underline underline-offset-4 ${focusRing}`}
                >
                  {site.email}
                </a>
              </p>
            </section>
          </div>
        </div>
      </article>
    </>
  );
}
