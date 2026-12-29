import Image from "next/image";
import { DemoBanner } from "@/components/demos/demo-banner";
import { DemoFooterNote } from "@/components/demos/demo-footer-note";
import { DemoInquiryForm } from "@/components/demos/demo-inquiry-form";
import { DemoJsonLd } from "@/components/demos/json-ld";
import { DemoNav } from "@/components/demos/demo-nav";

const businessName = "Fig & Foil";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HairSalon",
  name: `${businessName} (fictional demo)`,
  description: "Fictional hair salon demo. Not a real salon.",
  url: "https://aidanville.com/demos/fig-foil",
  telephone: "+1-925-555-0194",
  email: "hello@figandfoil.example.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "300 Placeholder Avenue",
    addressLocality: "Pleasanton",
    addressRegion: "CA",
    postalCode: "94566",
    addressCountry: "US",
  },
  openingHours: ["Tu-Fr 10:00-19:00", "Sa 09:00-17:00"],
};

export function FigFoilSite() {
  return (
    <div id="top">
      <DemoJsonLd data={jsonLd} />
      <DemoBanner businessName={businessName} />
      <DemoNav
        brand="Fig & Foil"
        links={[
          { href: "#menu", label: "Menu" },
          { href: "#stylists", label: "Stylists" },
          { href: "#gallery", label: "Gallery" },
          { href: "#hours", label: "Hours" },
        ]}
        cta={{ href: "#book", label: "Book online" }}
      />

      <main id="main">
        <section className="demo-wrap ff-hero">
          <div>
            <p className="ff-kicker">Hair salon · Pleasanton</p>
            <h1>Cuts, color, and a chair that feels unhurried.</h1>
            <p className="ff-lead">
              A neighborhood salon in Pleasanton for cuts, color, and blowouts.
              See the menu, meet the stylists, and book a chair.
            </p>
            <p>
              <a className="ff-btn" href="#book">
                Book online
              </a>
            </p>
          </div>
          <div className="ff-hero-media">
            <Image
              src="/demos/fig-foil/hero.jpg"
              alt="Black and white photo of a modern salon with styling chairs and tall windows"
              fill
              sizes="(max-width: 860px) 100vw, 560px"
              preload
            />
          </div>
        </section>

        <section className="demo-wrap" id="menu">
          <h2>Services and prices</h2>
          <p className="ff-lead">Fictional menu for this demo salon.</p>
          <table className="ff-menu">
            <thead>
              <tr>
                <th>Service</th>
                <th>From</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Women&apos;s cut and finish</td>
                <td>$85</td>
              </tr>
              <tr>
                <td>Men&apos;s cut</td>
                <td>$55</td>
              </tr>
              <tr>
                <td>Gloss or toner</td>
                <td>$45</td>
              </tr>
              <tr>
                <td>Partial highlight</td>
                <td>$145</td>
              </tr>
              <tr>
                <td>Full highlight or balayage</td>
                <td>$210</td>
              </tr>
              <tr>
                <td>Blowout</td>
                <td>$50</td>
              </tr>
            </tbody>
          </table>
        </section>

        <section className="demo-wrap" id="stylists">
          <h2>Stylists</h2>
          <div className="ff-grid-3">
            {[
              ["/demos/fig-foil/stylist-june.jpg", "June Hale", "Cuts and lived-in color."],
              ["/demos/fig-foil/stylist-rafael.jpg", "Rafael Ortiz", "Short cuts, fades, and beard shape."],
              ["/demos/fig-foil/stylist-mina.jpg", "Mina Park", "Balayage, gloss, and event styling."],
            ].map(([src, name, bio]) => (
              <article key={name} className="ff-card">
                <div className="ff-photo">
                  <Image src={src} alt={`Portrait of fictional stylist ${name}`} fill sizes="(max-width: 860px) 100vw, 340px" />
                </div>
                <h3>{name}</h3>
                <p>{bio} Fictional stylist for this demo.</p>
              </article>
            ))}
          </div>
        </section>

        <section className="demo-wrap" id="gallery">
          <h2>Gallery</h2>
          <div className="ff-gallery">
            {[
              ["/demos/fig-foil/cut.jpg", "Stylist blow-drying a client's hair"],
              ["/demos/fig-foil/style.jpg", "Person with long wavy hair seen from behind"],
              ["/demos/fig-foil/color.jpg", "Salon color bar with three burgundy chairs"],
              ["/demos/fig-foil/chairs.jpg", "Empty salon chairs facing a long mirror"],
              ["/demos/fig-foil/wash.jpg", "Client at a salon wash basin"],
              ["/demos/fig-foil/tools.jpg", "Hair tools arranged on a salon station"],
            ].map(([src, alt]) => (
              <figure key={src} className="ff-photo">
                <Image src={src} alt={alt} fill sizes="(max-width: 860px) 100vw, 340px" />
              </figure>
            ))}
          </div>
        </section>

        <section className="demo-wrap" id="hours">
          <div className="ff-grid-2">
            <div>
              <h2>Hours</h2>
              <ul>
                <li>Tuesday–Friday: 10:00 a.m. – 7:00 p.m.</li>
                <li>Saturday: 9:00 a.m. – 5:00 p.m.</li>
                <li>Sunday–Monday: closed</li>
              </ul>
            </div>
            <div>
              <h2>Policies</h2>
              <ul>
                <li>Please arrive 5 minutes early for color appointments.</li>
                <li>Cancellations inside 24 hours may be charged 50% of the booked service.</li>
                <li>A card on file is required to hold evening and Saturday appointments.</li>
                <li>These policies are sample copy for the demo salon.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="demo-wrap" id="book">
          <div className="ff-grid-2">
            <div>
              <h2>Book online</h2>
              <p className="ff-lead">
                On a live salon site, this would open the client&apos;s existing
                booking tool. This demo form does not send.
              </p>
              <p>
                Call <a href="tel:+19255550194">(925) 555-0194</a>
                <br />
                Email{" "}
                <a href="mailto:hello@figandfoil.example.com">
                  hello@figandfoil.example.com
                </a>
              </p>
            </div>
            <DemoInquiryForm
              submitLabel="Request an appointment"
              fields={[
                { name: "name", label: "Name", required: true, autoComplete: "name" },
                { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
                { name: "phone", label: "Phone", type: "tel", autoComplete: "tel" },
                {
                  name: "service",
                  label: "Service",
                  type: "select",
                  required: true,
                  options: ["Cut", "Color", "Cut and color", "Blowout"],
                },
                { name: "notes", label: "Preferred day or notes", type: "textarea" },
              ]}
            />
          </div>
        </section>
      </main>

      <footer>
        <div className="demo-wrap">
          <p>
            <strong>Fig & Foil</strong>
            <br />
            300 Placeholder Avenue, Pleasanton, CA 94566
            <br />
            (925) 555-0194 · hello@figandfoil.example.com
          </p>
          <DemoFooterNote businessName={businessName} />
        </div>
      </footer>
    </div>
  );
}
