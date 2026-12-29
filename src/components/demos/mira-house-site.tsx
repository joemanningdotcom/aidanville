import Image from "next/image";
import { DemoBanner } from "@/components/demos/demo-banner";
import { DemoFooterNote } from "@/components/demos/demo-footer-note";
import { DemoInquiryForm } from "@/components/demos/demo-inquiry-form";
import { DemoJsonLd } from "@/components/demos/json-ld";
import { DemoNav } from "@/components/demos/demo-nav";

const businessName = "Mira House Pilates";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ExerciseGym",
  name: `${businessName} (fictional demo)`,
  description:
    "Fictional boutique reformer Pilates studio demo. Not a real fitness business.",
  url: "https://aidanville.com/demos/mira-house",
  telephone: "+1-925-555-0168",
  email: "hello@mirahouse.example.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "200 Sample Street",
    addressLocality: "San Ramon",
    addressRegion: "CA",
    postalCode: "94583",
    addressCountry: "US",
  },
  areaServed: ["San Ramon", "Danville", "Alamo", "Pleasanton"],
};

export function MiraHouseSite() {
  return (
    <div id="top">
      <DemoJsonLd data={jsonLd} />
      <DemoBanner businessName={businessName} />
      <DemoNav
        brand="Mira House"
        links={[
          { href: "#classes", label: "Classes" },
          { href: "#schedule", label: "Schedule" },
          { href: "#coaches", label: "Coaches" },
          { href: "#pricing", label: "Pricing" },
        ]}
        cta={{ href: "#book", label: "Book a class" }}
      />

      <main id="main">
        <section className="demo-wrap mh-hero">
          <div>
            <p className="mh-kicker">Boutique reformer Pilates</p>
            <h1>Small classes. Careful coaching. A quieter studio.</h1>
            <p className="mh-lead">
              Reformer Pilates and small-group strength in San Ramon. Six
              reformers, careful coaching, and a quieter room than a chain gym.
            </p>
            <p>
              <a className="mh-btn" href="#book">
                Book a class
              </a>
            </p>
          </div>
          <div className="mh-hero-media">
            <Image
              src="/demos/mira-house/hero.jpg"
              alt="Wooden reformer and tower in a bright Pilates studio"
              fill
              sizes="(max-width: 860px) 100vw, 460px"
              preload
            />
          </div>
        </section>

        <section className="demo-wrap" id="classes">
          <h2>Class types</h2>
          <div className="mh-grid-3">
            <article className="mh-card">
              <div className="mh-photo">
                <Image
                  src="/demos/mira-house/mat.jpg"
                  alt="Two people stretching on mats in a sunlit studio"
                  fill
                  sizes="(max-width: 860px) 100vw, 340px"
                />
              </div>
              <h3>Reformer foundations</h3>
              <p>Fifty minutes on the reformer for new and returning students. Six reformers per class.</p>
            </article>
            <article className="mh-card">
              <div className="mh-photo">
                <Image
                  src="/demos/mira-house/class.jpg"
                  alt="Small group fitness class on mats in a brick studio"
                  fill
                  sizes="(max-width: 860px) 100vw, 340px"
                />
              </div>
              <h3>Athletic reformer</h3>
              <p>A stronger pace for students who already know the apparatus and want more load.</p>
            </article>
            <article className="mh-card">
              <div className="mh-photo">
                <Image
                  src="/demos/mira-house/strength.jpg"
                  alt="Person doing a sit-up on a mat in a small training studio"
                  fill
                  sizes="(max-width: 860px) 100vw, 340px"
                />
              </div>
              <h3>Small-group strength</h3>
              <p>Mat, light weights, and reformer work for students who want strength without a crowded floor.</p>
            </article>
          </div>
        </section>

        <section className="demo-wrap" id="schedule">
          <h2>Sample weekly schedule</h2>
          <p className="mh-lead">Fictional class times for this demo studio.</p>
          <table>
            <thead>
              <tr>
                <th>Day</th>
                <th>Morning</th>
                <th>Evening</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Monday</td>
                <td>7:00 Foundations</td>
                <td>6:00 Athletic reformer</td>
              </tr>
              <tr>
                <td>Wednesday</td>
                <td>8:30 Foundations</td>
                <td>5:30 Small-group strength</td>
              </tr>
              <tr>
                <td>Friday</td>
                <td>7:00 Athletic reformer</td>
                <td>5:00 Foundations</td>
              </tr>
              <tr>
                <td>Saturday</td>
                <td>9:00 Foundations</td>
                <td>10:15 Small-group strength</td>
              </tr>
            </tbody>
          </table>
        </section>

        <section className="demo-wrap" id="intro">
          <div className="mh-offer">
            <h2>Intro offer</h2>
            <p>
              First class $25 for new students. Includes a short equipment
              walkthrough before class. Fictional pricing for this demo.
            </p>
            <p>
              <a className="mh-btn" href="#book">
                Claim the intro class
              </a>
            </p>
          </div>
        </section>

        <section className="demo-wrap" id="coaches">
          <h2>Coaches</h2>
          <div className="mh-grid-3">
            {[
              ["/demos/mira-house/coach-lena.jpg", "Lena Cho", "Reformer foundations and private sessions."],
              ["/demos/mira-house/coach-omar.jpg", "Omar Reid", "Athletic reformer and strength classes."],
              ["/demos/mira-house/coach-aya.jpg", "Aya Mensah", "Foundations, mobility, and intro classes."],
            ].map(([src, name, bio]) => (
              <article key={name} className="mh-card mh-coach">
                <div className="mh-photo">
                  <Image src={src} alt={`Portrait of fictional coach ${name}`} fill sizes="(max-width: 860px) 100vw, 340px" />
                </div>
                <h3>{name}</h3>
                <p>{bio} Fictional coach for this demo.</p>
              </article>
            ))}
          </div>
        </section>

        <section className="demo-wrap" id="pricing">
          <h2>Pricing</h2>
          <table>
            <thead>
              <tr>
                <th>Option</th>
                <th>Price</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Intro class</td>
                <td>$25</td>
                <td>New students only</td>
              </tr>
              <tr>
                <td>Single class</td>
                <td>$38</td>
                <td>Any group class</td>
              </tr>
              <tr>
                <td>5-class pack</td>
                <td>$175</td>
                <td>Expires in 90 days</td>
              </tr>
              <tr>
                <td>Monthly unlimited</td>
                <td>$220</td>
                <td>Book up to 2 classes per day</td>
              </tr>
            </tbody>
          </table>
        </section>

        <section className="demo-wrap" id="book">
          <div className="mh-grid-2">
            <div>
              <h2>Book a class</h2>
              <p className="mh-lead">
                On a live studio site, this button would open the client&apos;s
                existing booking tool. This demo does not connect to a booking
                system.
              </p>
              <p>
                <a className="mh-btn" href="#book-form">
                  Book a class
                </a>
              </p>
              <div className="mh-photo" style={{ marginTop: "1rem" }}>
                <Image
                  src="/demos/mira-house/stretch.jpg"
                  alt="Silhouette of a person stretching outdoors at sunset"
                  fill
                  sizes="(max-width: 860px) 100vw, 520px"
                />
              </div>
            </div>
            <div id="book-form">
              <DemoInquiryForm
                submitLabel="Request a class"
                fields={[
                  { name: "name", label: "Name", required: true, autoComplete: "name" },
                  { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
                  {
                    name: "class",
                    label: "Class",
                    type: "select",
                    required: true,
                    options: ["Intro class", "Reformer foundations", "Athletic reformer", "Small-group strength"],
                  },
                  { name: "notes", label: "Notes", type: "textarea" },
                ]}
              />
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="demo-wrap">
          <p>
            <strong>Mira House Pilates</strong>
            <br />
            200 Sample Street, San Ramon, CA 94583
            <br />
            (925) 555-0168 · hello@mirahouse.example.com
          </p>
          <DemoFooterNote businessName={businessName} />
        </div>
      </footer>
    </div>
  );
}
