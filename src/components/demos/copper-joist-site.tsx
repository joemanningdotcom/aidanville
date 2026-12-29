import Image from "next/image";
import { DemoBanner } from "@/components/demos/demo-banner";
import { DemoFooterNote } from "@/components/demos/demo-footer-note";
import { DemoInquiryForm } from "@/components/demos/demo-inquiry-form";
import { DemoJsonLd } from "@/components/demos/json-ld";
import { DemoNav } from "@/components/demos/demo-nav";

const businessName = "Copper & Joist Remodeling";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: `${businessName} (fictional demo)`,
  description:
    "Fictional residential remodeling demo for kitchens, baths, and additions. Not a real contractor.",
  url: "https://aidanville.com/demos/copper-joist",
  telephone: "+1-925-555-0142",
  email: "hello@copperandjoist.example.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "100 Example Lane",
    addressLocality: "Danville",
    addressRegion: "CA",
    postalCode: "94526",
    addressCountry: "US",
  },
  areaServed: ["Danville", "Alamo", "San Ramon", "Pleasanton"],
};

export function CopperJoistSite() {
  return (
    <div id="top">
      <DemoJsonLd data={jsonLd} />
      <DemoBanner businessName={businessName} />
      <DemoNav
        brand="Copper & Joist"
        links={[
          { href: "#services", label: "Services" },
          { href: "#gallery", label: "Projects" },
          { href: "#process", label: "Process" },
          { href: "#area", label: "Service area" },
        ]}
        cta={{ href: "#estimate", label: "Request an estimate" }}
      />

      <main id="main">
        <section className="demo-wrap cj-hero">
          <div className="cj-hero-copy">
            <p className="cj-kicker">Residential remodeling · Tri-Valley</p>
            <h1>Kitchens, baths, and additions built to last.</h1>
            <p className="cj-lead">
              Kitchen, bath, and addition work for homes in Danville, Alamo, San
              Ramon, and Pleasanton. Clear scope, a written estimate, and one
              crew from the first walkthrough to the last.
            </p>
            <p>
              <a className="cj-btn" href="#estimate">
                Request an estimate
              </a>
            </p>
            <p className="cj-license">
              Example license number: CSLB #0000000 — placeholder for this demo,
              not a real license.
            </p>
          </div>
          <div className="cj-hero-media">
            <Image
              src="/demos/copper-joist/hero.jpg"
              alt="Bright remodeled kitchen with white cabinets and a marble island"
              fill
              sizes="(max-width: 860px) 100vw, 520px"
              preload
            />
          </div>
        </section>

        <section className="demo-wrap" id="services">
          <h2>Services</h2>
          <div className="cj-grid-3">
            <article className="cj-card">
              <h3>Kitchen remodels</h3>
              <p>
                Layout changes, cabinetry, lighting, and finishes planned around
                how the household actually cooks and gathers.
              </p>
            </article>
            <article className="cj-card">
              <h3>Bathroom remodels</h3>
              <p>
                Primary baths, guest baths, and powder rooms with waterproofing,
                tile, and fixtures specified before demolition.
              </p>
            </article>
            <article className="cj-card">
              <h3>Room additions</h3>
              <p>
                Rear additions and opened floor plans, with structure, permits,
                and finish work coordinated under one schedule.
              </p>
            </article>
          </div>
        </section>

        <section className="demo-wrap" id="gallery">
          <h2>Project gallery</h2>
          <p className="cj-lead">
            Sample project photos for this fictional studio. They are not
            completed jobs by a real local contractor.
          </p>
          <div className="cj-gallery">
            {[
              ["/demos/copper-joist/kitchen.jpg", "White kitchen with a marble island and citrus on the counter"],
              ["/demos/copper-joist/bath.jpg", "Modern bathroom with a freestanding tub and vessel sink"],
              ["/demos/copper-joist/addition.jpg", "Contemporary home exterior with wood cladding and large windows"],
              ["/demos/copper-joist/living.jpg", "Open living room and kitchen after a remodel"],
              ["/demos/copper-joist/build.jpg", "Kitchen remodel in progress with new cabinets being installed"],
              ["/demos/copper-joist/craft.jpg", "Hands fastening hardware during finish carpentry"],
            ].map(([src, alt]) => (
              <figure key={src} className="cj-photo">
                <Image src={src} alt={alt} fill sizes="(max-width: 860px) 100vw, 340px" />
              </figure>
            ))}
          </div>
        </section>

        <section className="demo-wrap" id="process">
          <h2>How a project runs</h2>
          <ol className="cj-steps">
            <li>
              <strong>Site visit.</strong> Walk the rooms, note constraints, and
              talk through how the household wants to live in the space.
            </li>
            <li>
              <strong>Scope and estimate.</strong> Written scope, allowances, and
              a schedule before any demolition starts.
            </li>
            <li>
              <strong>Build.</strong> One project lead, weekly updates, and
              change orders signed before extra work begins.
            </li>
            <li>
              <strong>Walkthrough.</strong> Punch list, care notes, and a final
              walk before the last payment.
            </li>
          </ol>
        </section>

        <section className="demo-wrap" id="area">
          <div className="cj-grid-2">
            <div>
              <h2>Service area</h2>
              <p className="cj-lead">
                This fictional studio lists Danville, Alamo, San Ramon, and
                Pleasanton. A live contractor site would name the towns it
                actually serves and any travel limits.
              </p>
              <ul>
                <li>Danville</li>
                <li>Alamo</li>
                <li>San Ramon</li>
                <li>Pleasanton</li>
              </ul>
            </div>
            <div className="cj-photo">
              <Image
                src="/demos/copper-joist/plans.jpg"
                alt="Architectural drawings and a pencil on a work table"
                fill
                sizes="(max-width: 860px) 100vw, 520px"
              />
            </div>
          </div>
        </section>

        <section className="demo-wrap" id="estimate">
          <div className="cj-grid-2">
            <div>
              <h2>Request an estimate</h2>
              <p className="cj-lead">
                Tell us the rooms, the town, and the timing. This demo form does
                not send a message.
              </p>
              <p>
                Call <a href="tel:+19255550142">(925) 555-0142</a>
                <br />
                Email{" "}
                <a href="mailto:hello@copperandjoist.example.com">
                  hello@copperandjoist.example.com
                </a>
              </p>
            </div>
            <DemoInquiryForm
              submitLabel="Send estimate request"
              fields={[
                { name: "name", label: "Name", required: true, autoComplete: "name" },
                { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
                { name: "phone", label: "Phone", type: "tel", autoComplete: "tel" },
                {
                  name: "project",
                  label: "Project type",
                  type: "select",
                  required: true,
                  options: ["Kitchen", "Bathroom", "Addition", "More than one room"],
                },
                { name: "details", label: "Project details", type: "textarea", required: true },
              ]}
            />
          </div>
        </section>
      </main>

      <footer>
        <div className="demo-wrap">
          <p>
            <strong>Copper & Joist Remodeling</strong>
            <br />
            100 Example Lane, Danville, CA 94526
            <br />
            (925) 555-0142 · hello@copperandjoist.example.com
          </p>
          <DemoFooterNote businessName={businessName} />
        </div>
      </footer>
    </div>
  );
}
