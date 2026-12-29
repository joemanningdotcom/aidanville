import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { aiHelpTowns } from "@/config/ai-help";
import { starterPackPages, starterPacks } from "@/config/starter-packs";
import {
  about,
  consulting,
  contact,
  hero,
  homeFaqs,
  howItWorks,
  site,
  websiteContactHref,
  websiteOffers,
  whatIHelpWith,
  type HelpIconName,
} from "@/config/site";
import { websitesPage } from "@/config/websites";
import { startPage } from "@/config/start";
import { PriceLadder } from "@/components/price-ladder";
import { aiTimeSaver } from "@/config/ai-time-saver";
import { whichAiTool } from "@/config/which-ai-tool";
import { ContactForm } from "@/components/contact-form";
import { PeakMark } from "@/components/peak-mark";

const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-canvas";

export function HomePage() {
  return (
    <>
      <section className="px-5 pb-16 pt-10 sm:px-8 md:pb-24 md:pt-16">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.85fr)] lg:gap-16">
          <div className="order-2 lg:order-1">
            <p className="font-display text-sm font-extrabold uppercase tracking-[0.16em]">
              {hero.eyebrow}
            </p>
            <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              {hero.headline}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed md:text-xl">{hero.subline}</p>
            <div className="mt-8">
              <a href={`#${contact.id}`} className={`btn-solid text-lg ${focusRing}`}>
                {hero.cta}
              </a>
            </div>
            <div className="mt-8 flex max-w-xl flex-col gap-4">
              <aside className="rounded-3xl border border-line bg-card px-5 py-5">
                <p className="font-display text-sm font-extrabold uppercase tracking-[0.16em]">
                  {whichAiTool.homeCallout.kicker}
                </p>
                <p className="mt-2 font-display text-xl font-extrabold leading-snug">
                  <Link
                    href={whichAiTool.path}
                    className={`rounded-md underline-offset-4 hover:underline ${focusRing}`}
                  >
                    {whichAiTool.title}
                  </Link>
                </p>
                <p className="mt-2 leading-relaxed text-muted">{whichAiTool.homeCallout.body}</p>
              </aside>
              <aside className="rounded-3xl border border-line bg-card px-5 py-5">
                <p className="font-display text-sm font-extrabold uppercase tracking-[0.16em]">
                  {aiTimeSaver.homeCallout.kicker}
                </p>
                <p className="mt-2 font-display text-xl font-extrabold leading-snug">
                  <Link
                    href={aiTimeSaver.path}
                    className={`rounded-md underline-offset-4 hover:underline ${focusRing}`}
                  >
                    {aiTimeSaver.title}
                  </Link>
                </p>
                <p className="mt-2 leading-relaxed text-muted">{aiTimeSaver.homeCallout.body}</p>
              </aside>
            </div>
          </div>
          <PeakMark
            className="order-1 h-24 w-full text-gold sm:h-28 lg:order-2 lg:h-44"
            strokeWidth={3}
            title="A line drawing of Mount Diablo’s twin peaks"
          />
        </div>
      </section>

      <section id="websites" className="scroll-mt-24 bg-canvas-deep px-5 py-16 sm:px-8 md:py-24">
        <div className="mx-auto w-full max-w-6xl">
          <p className="font-display text-sm font-extrabold uppercase tracking-[0.16em]">
            Managed websites
          </p>
          <h2 className="mt-3 max-w-3xl font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            {websitesPage.headline}
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed">{websitesPage.pitch}</p>
          <p className="mt-4 max-w-2xl text-lg font-semibold leading-relaxed">
            {websiteOffers.launch.name} is {websiteOffers.launch.pricePhrase}.{" "}
            {websiteOffers.launch.payment} {websiteOffers.care.name} is{" "}
            {websiteOffers.care.pricePhrase}. It is the recommended default, and it is still
            optional. Published fixed prices. No hourly billing.
          </p>
          <ol className="mt-8 grid gap-4 md:grid-cols-3">
            {websitesPage.steps.map((step, index) => (
              <li key={step.title} className="rounded-3xl border border-line bg-card px-5 py-6">
                <h3 className="font-display text-xl font-extrabold">
                  <span aria-hidden="true">{index + 1}. </span>
                  {step.title}
                </h3>
                <p className="mt-2 leading-relaxed text-muted">{step.body}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link href={websiteContactHref} className={`btn-solid text-lg ${focusRing}`}>
              Ask about a website
            </Link>
            <Link
              href={websitesPage.path}
              className={`rounded-md font-semibold underline underline-offset-4 ${focusRing}`}
            >
              See what the website includes
            </Link>
          </div>
        </div>
      </section>

      <section id={consulting.id} className="scroll-mt-24 px-5 py-16 sm:px-8 md:py-24">
        <div className="mx-auto w-full max-w-6xl">
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            {consulting.title}
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{consulting.intro}</p>
          <ul className="mt-10 grid gap-4 md:grid-cols-2">
            {consulting.items.map((item) => (
              <li key={item.href} className="rounded-3xl border border-line bg-card px-5 py-6 sm:px-6">
                <p className="font-display text-sm font-extrabold uppercase tracking-[0.16em]">
                  {item.kicker}
                </p>
                <h3 className="mt-2 font-display text-2xl font-extrabold">
                  <Link
                    href={item.href}
                    className={`rounded-md underline-offset-4 hover:underline ${focusRing}`}
                  >
                    {item.title}
                  </Link>
                </h3>
                <p className="mt-3 leading-relaxed text-muted">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id={whatIHelpWith.id} className="scroll-mt-24 bg-canvas-deep px-5 py-16 sm:px-8 md:py-24">
        <div className="mx-auto w-full max-w-6xl">
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            {whatIHelpWith.title}
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{whatIHelpWith.intro}</p>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {whatIHelpWith.items.map((item) => (
              <li key={item.title} className="rounded-3xl border border-line bg-card px-5 py-6 sm:px-6">
                <HelpIcon name={item.icon} />
                <h3 className="font-display text-xl font-extrabold">{item.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{item.body}</p>
                {"examples" in item ? (
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.examples}</p>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id={howItWorks.id} className="scroll-mt-24 px-5 py-16 sm:px-8 md:py-24">
        <div className="mx-auto w-full max-w-6xl">
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            {howItWorks.title}
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{howItWorks.intro}</p>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed">
            Not sure which?{" "}
            <Link
              href={startPage.path}
              className={`rounded-md font-semibold underline underline-offset-4 ${focusRing}`}
            >
              See which option fits
            </Link>
            .
          </p>
          <PriceLadder />
          <div className="mt-10">
            <h3 className="font-display text-2xl font-extrabold tracking-tight">
              <Link
                href={starterPacks.path}
                className={`rounded-md underline-offset-4 hover:underline ${focusRing}`}
              >
                {starterPacks.headline}
              </Link>
            </h3>
            <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted">
              Same fixed prices, for the chores that fill a week in Danville, Alamo, San Ramon, and the
              Tri-Valley.
            </p>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {starterPackPages.map((page) => (
                <li key={page.path} className="rounded-3xl border border-line bg-card px-5 py-5">
                  <h4 className="font-display text-xl font-extrabold">
                    <Link
                      href={page.path}
                      className={`rounded-md underline-offset-4 hover:underline ${focusRing}`}
                    >
                      {page.navLabel}
                    </Link>
                  </h4>
                  <p className="mt-2 leading-relaxed text-muted">{page.pitch}</p>
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-8 max-w-2xl text-lg font-semibold leading-relaxed">{howItWorks.footnote}</p>
        </div>
      </section>

      <section id="questions" className="scroll-mt-24 bg-canvas-deep px-5 py-16 sm:px-8 md:py-24">
        <div className="mx-auto w-full max-w-6xl">
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Questions people ask
          </h2>
          <ul className="mt-8 max-w-3xl space-y-8">
            {homeFaqs.map((item) => (
              <li key={item.question}>
                <h3 className="font-display text-xl font-extrabold">{item.question}</h3>
                <p className="mt-2 text-lg leading-relaxed text-muted">{item.answer}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-3xl text-lg leading-relaxed">
            Local pages for{" "}
            {aiHelpTowns.map((town, index) => {
              const last = index === aiHelpTowns.length - 1;
              const first = index === 0;
              return (
                <span key={town.slug}>
                  {first ? null : last ? ", and " : ", "}
                  <Link
                    href={town.path}
                    className={`font-semibold underline underline-offset-4 ${focusRing}`}
                  >
                    {town.name}
                  </Link>
                </span>
              );
            })}
            . Gyms and studios are the lead niche, with starter packs for salons, dentists, realtors, restaurants, and contractors.
          </p>
        </div>
      </section>

      <section id={about.id} className="scroll-mt-24 px-5 py-16 sm:px-8 md:py-24">
        <div className="mx-auto grid w-full max-w-6xl gap-10 md:grid-cols-[16rem_minmax(0,1fr)] md:items-start md:gap-14">
          <figure className="max-w-64">
            <div className="rounded-3xl bg-oak p-2.5 text-cream">
              <Image
                src={about.photo.src}
                alt={about.photo.alt}
                width={900}
                height={1200}
                sizes="256px"
                className="aspect-[3/4] w-full rounded-2xl object-cover"
              />
              <div className="flex items-center justify-between gap-3 px-1.5 pb-1 pt-2.5">
                <PeakMark className="h-5 w-16 text-gold" strokeWidth={2} />
                <span className="font-display text-sm font-extrabold tracking-[0.16em]">
                  {about.photo.initials}
                </span>
              </div>
            </div>
            <figcaption className="mt-3 text-sm text-muted">{about.photo.caption}</figcaption>
          </figure>

          <div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              {about.title}
            </h2>
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-4 max-w-2xl text-lg leading-relaxed">
                {paragraph}
              </p>
            ))}

            {about.testimonial.isPlaceholder ? null : (
              <figure className="mt-8 max-w-2xl border-l-4 border-gold bg-card px-5 py-5 sm:px-6">
                <blockquote className="text-lg leading-relaxed">
                  <p>“{about.testimonial.quote}”</p>
                </blockquote>
                <figcaption className="mt-4 font-semibold">
                  <cite className="not-italic">{about.testimonial.name}</cite>
                  <span className="font-normal"> — {about.testimonial.detail}</span>
                </figcaption>
              </figure>
            )}
          </div>
        </div>
      </section>

      <section id={contact.id} className="scroll-mt-24 bg-canvas-deep px-5 py-16 sm:px-8 md:py-24">
        <div className="mx-auto grid w-full max-w-6xl gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-start lg:gap-16">
          <div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              {contact.title}
            </h2>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-muted">{contact.intro}</p>
            <p className="mt-6 text-lg">
              {contact.mailtoLead}{" "}
              <a
                href={`mailto:${site.email}`}
                className={`font-semibold underline underline-offset-4 ${focusRing} rounded-md`}
              >
                {site.email}
              </a>
            </p>
          </div>
          <Suspense fallback={<p className="text-lg text-muted">Loading the form…</p>}>
            <ContactForm />
          </Suspense>
        </div>
      </section>
    </>
  );
}

function HelpIcon({ name }: { name: HelpIconName }) {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="mb-4 text-gold"
    >
      {iconPaths[name]}
    </svg>
  );
}

const stroke = {
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const iconPaths: Record<HelpIconName, React.ReactNode> = {
  intro: (
    <path
      {...stroke}
      d="M12 3.2l1.15 4.35L17.5 8.7l-4.35 1.15L12 14.2l-1.15-4.35L6.5 8.7l4.35-1.15L12 3.2zM17.2 14.6l.55 2.05 2.05.55-2.05.55-.55 2.05-.55-2.05-2.05-.55 2.05-.55.55-2.05z"
    />
  ),
  tools: (
    <>
      <path {...stroke} d="M9 6.5h10.5M9 12h10.5M9 17.5h10.5" />
      <path {...stroke} d="M4.2 6.7l1.15 1.15 2.15-2.3M4.2 12.2l1.15 1.15 2.15-2.3" />
      <rect {...stroke} x="4.1" y="16.1" width="3.1" height="3.1" rx="0.6" />
    </>
  ),
  setup: (
    <>
      <path {...stroke} d="M4 8h16M4 16h16" />
      <circle {...stroke} cx="9" cy="8" r="2.15" className="fill-card" />
      <circle {...stroke} cx="15" cy="16" r="2.15" className="fill-card" />
    </>
  ),
  agents: (
    <>
      <rect {...stroke} x="2.4" y="6.5" width="6.6" height="11" rx="1.4" />
      <rect {...stroke} x="15" y="6.5" width="6.6" height="11" rx="1.4" />
      <path {...stroke} d="M9.4 12h4.4M12 10.1L14.1 12 12 13.9" />
    </>
  ),
  social: (
    <>
      <rect {...stroke} x="3.5" y="4" width="17" height="16" rx="2" />
      <path {...stroke} d="M7 15.4l2.7-2.7 2 2 2.3-2.3L17 15.4" />
      <circle cx="8.4" cy="8.3" r="1.05" fill="currentColor" />
    </>
  ),
  everyday: (
    <>
      <rect {...stroke} x="3" y="5.5" width="18" height="13" rx="1.6" />
      <path {...stroke} d="M4.2 7.2L12 12.4l7.8-5.2" />
    </>
  ),
  training: (
    <>
      <circle {...stroke} cx="8" cy="8" r="2.15" />
      <path {...stroke} d="M3.7 17.6c.45-2.55 2.05-3.9 4.3-3.9s3.85 1.35 4.3 3.9" />
      <circle {...stroke} cx="16.2" cy="8.7" r="1.7" />
      <path {...stroke} d="M13.3 17.6c.3-1.9 1.45-3 2.9-3s2.6 1.1 2.9 3" />
    </>
  ),
};
