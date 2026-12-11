import { SiteSvg } from "@/components/decor/SiteSvg";
import Link from "next/link";

export function ContactPage() {
  return (
    <main>
      <section className="contact-hero" aria-labelledby="contact-title">
        <div className="contact-shell contact-hero-layout">
          <div className="contact-intro">
            <h1 id="contact-title">Let’s talk about your next project.</h1>
            <p>
              Have a question about printing, production or branding? We can help you discuss options, specifications,
              pricing and bulk orders.
            </p>
            <Link className="contact-text-link" href="/services">
              Explore Our Services <span aria-hidden="true">↗</span>
            </Link>
          </div>

          <div className="contact-address-card">
            <p className="contact-eyebrow">Visit Us</p>
            <h2>Mabushi, Abuja</h2>
            <address>
              Suite B1, SHM Complex,
              <br />
              Mabushi, Abuja, Nigeria.
            </address>
            <div className="contact-address-footer">
              <a
                className="contact-instagram-link"
                href="https://www.instagram.com/hjmh.innovations/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <SiteSvg file="instagram.svg" className="contact-instagram-icon" />
                Instagram
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="section features-section contact-content">
        <section className="contact-shell contact-planning" aria-labelledby="contact-planning-title">
          <div>
            <p className="contact-eyebrow">Planning a print project?</p>
            <h2 id="contact-planning-title">What to share with us</h2>
            <p>Send us the details you have so we can recommend the right materials and finishes for your project.</p>
          </div>
          <ol className="contact-checklist">
            <li>The product or service you need</li>
            <li>Quantity, size and specifications</li>
            <li>Artwork or brand assets, if available</li>
            <li>Discuss terms and get the job done</li>
          </ol>
        </section>

        <section className="contact-shell contact-sample" aria-labelledby="contact-sample-title">
          <h2 id="contact-sample-title">Office address and contact details</h2>
          <address>
            <a
              className="contact-map-link"
              href="https://maps.app.goo.gl/MtaSMmXAPa51CPz18"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-address-line">
                <SiteSvg file="map-pin.svg" className="contact-address-icon" />
                Suite B1, SHM Complex, Mabushi, Abuja, Nigeria <span aria-hidden="true">↗</span>
              </span>
              <span className="contact-map-label">Open in Google Maps</span>
            </a>
          </address>
          <dl>
            <div>
              <dt>Phone</dt>
              <dd>
                <a href="tel:+2348032895860">+234 803 289 5860</a>
              </dd>
              <dd>
                <a href="tel:+2348034105215">+234 803 410 5215</a>
              </dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>
                <a href="mailto:office@hjmhinnovations.com">office@hjmhinnovations.com</a>
              </dd>
            </div>
            <div>
              <dt>Business hours</dt>
              <dd>Monday–Friday, 9:00 AM–5:00 PM</dd>
              <dd>Saturday, 9:00 AM–2:00 AM</dd>
            </div>
          </dl>
        </section>
      </div>
    </main>
  );
}