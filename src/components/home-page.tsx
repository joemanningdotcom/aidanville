import Image from "next/image";
import { about, contact, hero, howItWorks, site, whatIFix } from "@/config/site";
import { ContactForm } from "@/components/contact-form";
import { PeakMark } from "@/components/peak-mark";

const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-oak focus-visible:ring-offset-2 focus-visible:ring-offset-cream";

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
          </div>
          <PeakMark
            className="order-1 h-24 w-full text-gold sm:h-28 lg:order-2 lg:h-44"
            strokeWidth={3}
            title="A line drawing of Mount Diablo’s twin peaks"
          />
        </div>
      </section>

      <section id={whatIFix.id} className="scroll-mt-24 px-5 py-16 sm:px-8 md:py-24">
        <div className="mx-auto w-full max-w-6xl">
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            {whatIFix.title}
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed">{whatIFix.intro}</p>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {whatIFix.items.map((item) => (
              <li key={item.title} className="rounded-3xl border border-line bg-foam px-5 py-6 sm:px-6">
                <span className="mb-4 block h-0.5 w-8 bg-gold" aria-hidden="true" />
                <h3 className="font-display text-xl font-extrabold">{item.title}</h3>
                <p className="mt-2 leading-relaxed">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id={howItWorks.id} className="scroll-mt-24 bg-cream-deep px-5 py-16 sm:px-8 md:py-24">
        <div className="mx-auto w-full max-w-6xl">
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            {howItWorks.title}
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed">{howItWorks.intro}</p>
          <ul className="mt-10 grid gap-4 lg:grid-cols-3">
            {howItWorks.tiers.map((tier) => (
              <li key={tier.name} className="flex flex-col rounded-3xl border border-line bg-foam px-6 py-7">
                <h3 className="font-display text-2xl font-extrabold">{tier.name}</h3>
                <p className="mt-4 font-display text-3xl font-extrabold tracking-tight">{tier.price}</p>
                <p className="mt-4 text-lg leading-relaxed">{tier.description}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-2xl text-lg font-semibold leading-relaxed">{howItWorks.footnote}</p>
        </div>
      </section>

      <section id={about.id} className="scroll-mt-24 px-5 py-16 sm:px-8 md:py-24">
        <div className="mx-auto grid w-full max-w-6xl gap-10 md:grid-cols-[16rem_minmax(0,1fr)] md:items-start md:gap-14">
          <figure className="max-w-64">
            {about.photo.src ? (
              <Image
                src={about.photo.src}
                alt={about.photo.alt}
                width={640}
                height={800}
                className="aspect-[4/5] w-full rounded-3xl object-cover"
              />
            ) : (
              <div
                aria-hidden="true"
                className="flex aspect-[4/5] w-full flex-col items-center justify-center gap-3 rounded-3xl bg-oak text-cream"
              >
                <PeakMark className="h-8 w-28 text-gold" strokeWidth={2.25} />
                <span className="font-display text-6xl font-extrabold leading-none">
                  {about.photo.initials}
                </span>
              </div>
            )}
            <figcaption className={about.photo.isPlaceholder ? "mt-3 text-sm font-semibold" : "sr-only"}>
              {about.photo.alt}
            </figcaption>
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

            <figure className="mt-8 max-w-2xl border-l-4 border-gold bg-foam px-5 py-5 sm:px-6">
              {about.testimonial.isPlaceholder ? (
                <p className="text-sm font-extrabold uppercase tracking-[0.14em]">
                  {about.testimonial.placeholderLabel}
                </p>
              ) : null}
              <blockquote className="mt-2 text-lg leading-relaxed">
                <p>“{about.testimonial.quote}”</p>
              </blockquote>
              <figcaption className="mt-4 font-semibold">
                <cite className="not-italic">{about.testimonial.name}</cite>
                <span className="font-normal"> — {about.testimonial.detail}</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section id={contact.id} className="scroll-mt-24 bg-cream-deep px-5 py-16 sm:px-8 md:py-24">
        <div className="mx-auto grid w-full max-w-6xl gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-start lg:gap-16">
          <div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              {contact.title}
            </h2>
            <p className="mt-4 max-w-md text-lg leading-relaxed">{contact.intro}</p>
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
          <ContactForm />
        </div>
      </section>
    </>
  );
}
