import { SiteSvg } from "@/components/decor/SiteSvg";
import { SiteSvgImg } from "@/components/decor/SiteSvgImg";
import { OpenServiceCategorySheetLink } from "@/components/sheets/OpenServiceCategorySheetLink";
import { ClientLogoList } from "@/components/site/ClientLogoList";
import Link from "next/link";

export function HomePageContent() {
  return (
    <>
      <div>
        <section className="section hero-home-section">
          <div data-video-urls="/assets/bg.webm" data-autoplay="true" data-loop="true" data-wf-ignore="true" className="video-hero-home w-background-video w-background-video-atom"><video id="6a252c54-fab7-db86-4715-17b58cc73611-video" autoPlay loop muted playsInline preload="auto" data-hero-video data-wf-ignore="true" data-object-fit="cover">
              <source src="/assets/bg.webm" type="video/webm" data-wf-ignore="true" />
            </video>
            <div className="w-layout-blockcontainer main-container w-container">
              <div className="master-hero-home">
                <div className="content-hero-home">
                  <p className="label-small">Printing. Production. Branding.</p>
                  <h1>From idea to impression.</h1>
                  <p className="hjmh-hero-description">Bring your ideas to life with high-quality printing, professional branding
                    and
                    innovative production solutions. From individual orders to large-scale projects, HJMH Innovations helps
                    you make
                    the right impression.</p>
                  <div className="button-wrap-hero-home"><Link href="/contact" data-button data-wf--cta-main--variant="primary" className="cta-main w-inline-block">
                      <div className="button-text-mask">
                        <div data-button-text className="button-text">Contact Us</div>
                      </div>
                      <div className="button-icon-wrap right">
                        <div data-button-icon-right>
                          <SiteSvg file="icon-arrow-right.svg" className="icon-button w-embed" />
                        </div>
                        <div data-button-icon-right>
                          <SiteSvg file="icon-arrow-right.svg" className="icon-button w-embed" />
                        </div>
                      </div>
                      <div data-button-bg className="button-bg" />
                    </Link><Link href="/services" data-button data-wf--cta-main--variant="secondary" className="cta-main w-variant-1ff8d96e-78cc-eac8-de90-206ecdaded5f w-inline-block">
                      <div className="button-text-mask">
                        <div data-button-text className="button-text w-variant-1ff8d96e-78cc-eac8-de90-206ecdaded5f">Explore Our
                          Services</div>
                      </div>
                      <div data-button-bg className="button-bg w-variant-1ff8d96e-78cc-eac8-de90-206ecdaded5f" />
                    </Link></div>
                </div>
                <a className="map-card" href="https://maps.app.goo.gl/MtaSMmXAPa51CPz18" target="_blank" rel="noopener noreferrer" aria-label="Find us on Google Maps">
                  <div className="image-wrap-map"><img src="https://cdn.prod.website-files.com/69088e9cbe595647126a3125/6909ff40fcede156eedec149_Map.webp" loading="lazy" style={{WebkitTransform: 'translate3d(0, 0, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)', MozTransform: 'translate3d(0, 0, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)', msTransform: 'translate3d(0, 0, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)', transform: 'translate3d(0, 0, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)'}} alt="Aerial map view showing a dense urban area with the Sanboku Museum and the ER Memorial surrounded by trees and streets." className="image-cover" /></div>
                  <div className="label-small">Find us</div>
                </a>
              </div>
            </div>
            <div className="overlay-hero-home" />
          </div>
        </section>
        <section className="section features-section hjmh-overview" aria-labelledby="hjmh-overview-title">
          <div className="w-layout-blockcontainer main-container w-container">
            <div className="wrap-about-home">
              <div className="label-large">Who We Are</div>
              <h2 id="hjmh-overview-title" className="text-h4 no-margins">Printing, production and branding for individuals,
                businesses and organisations, from everyday essentials to special events.</h2>
            </div>
            <div className="w-layout-grid features-grid">
              <div className="feature-card">
                <div className="hjmh-overview-feature-visual" aria-hidden="true">
                  <img className="icon-feature-card" src="/assets/images/overview-print-signage.webp" width={384} height={384} alt="" loading="lazy" decoding="async" />
                </div>
                <div className="text-wrap-feature-card">
                  <div className="text-h6">Print &amp; Signage</div>
                  <div className="tone-medium">Digital prints, banners and signage for businesses and events.</div>
                </div>
              </div>
              <div className="feature-card">
                <div className="hjmh-overview-feature-visual" aria-hidden="true">
                  <img className="icon-feature-card" src="/assets/images/overview-who-we-serve.webp" width={384} height={384} alt="" loading="lazy" decoding="async" />
                </div>
                <div className="text-wrap-feature-card">
                  <div className="text-h6">Who We Serve</div>
                  <div className="tone-medium">Individuals, businesses, government agencies and other organisations.</div>
                </div>
              </div>
              <div className="feature-card">
                <div className="hjmh-overview-feature-visual" aria-hidden="true">
                  <img className="icon-feature-card" src="/assets/images/overview-branded-essentials.webp" width={384} height={384} alt="" loading="lazy" decoding="async" />
                </div>
                <div className="text-wrap-feature-card">
                  <div className="text-h6">Branded Essentials</div>
                  <div className="tone-medium">Custom stationery, merchandise and promotional materials.</div>
                </div>
              </div>
              <div className="feature-card">
                <div className="hjmh-overview-feature-visual" aria-hidden="true">
                  <img className="icon-feature-card" src="/assets/images/overview-single-copies-bulk-runs.webp" width={384} height={384} alt="" loading="lazy" decoding="async" />
                </div>
                <div className="text-wrap-feature-card">
                  <div className="text-h6">Single Copies &amp; Bulk Runs</div>
                  <div className="tone-medium">Digital printing for one-off orders and larger projects.</div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="section philosophy-section" aria-labelledby="hjmh-approach-title">
          <div className="w-layout-blockcontainer main-container w-container">
            <div className="w-layout-grid phi-halves">
              <div className="left-column">
                <div className="image-wrap-column"><img src="/assets/images/print-proof.webp" loading="lazy" alt="A print technician examines a navy and amber colour proof beside a digital press." className="image-cover" /></div><img src="/assets/images/floating-paper-swatches.webp" loading="lazy" alt="" className="image-absolute-1" /><SiteSvgImg file="print-halftone.svg" className="image-absolute-2" /><SiteSvgImg file="print-registration.svg" className="image-absolute-3" />
              </div>
              <div className="content-column">
                <div data-wf--tag--variant="lift" className="label-master">
                  <div className="label-small">Our Approach</div>
                </div>
                <div className="heading-column">
                  <h2 id="hjmh-approach-title" className="no-margins">Good print starts with understanding your needs.</h2>
                  <div>Tell us what you’re making and how it will be used. From business cards to large displays, we’ll help
                    you choose the right materials and finish for the job.</div>
                </div><Link href="/about" data-button data-wf--cta-main--variant="secondary" className="cta-main w-variant-1ff8d96e-78cc-eac8-de90-206ecdaded5f w-inline-block">
                  <div className="button-text-mask">
                    <div data-button-text className="button-text w-variant-1ff8d96e-78cc-eac8-de90-206ecdaded5f">More About Us
                    </div>
                  </div>
                  <div data-button-bg className="button-bg w-variant-1ff8d96e-78cc-eac8-de90-206ecdaded5f" />
                </Link>
              </div>
            </div>
          </div>
        </section>
        <section id="services" className="section hjmh-services" aria-labelledby="hjmh-services-title">
          <div className="w-layout-blockcontainer main-container w-container">
            <header className="hjmh-services-intro">
              <p className="label-master label-small">What We Do</p>
              <h2 id="hjmh-services-title">Everything your brand needs in print.</h2>
              <p>Discover printing and branding solutions tailored to your everyday needs, business requirements and
                large-scale projects.</p>
            </header>
            <div className="hjmh-services-grid">
              <article className="hjmh-service-card">
                <OpenServiceCategorySheetLink categoryId="digital-printing" title="Digital Printing" className="link-program-card" aria-labelledby="hjmh-service-1">
                  <div className="image-wrap-program-card">
                    <img src="/assets/images/service-digital-printing.webp" width={504} height={504} className="image-cover" alt="" loading="lazy" decoding="async" />
                  </div>
                  <div className="content-program-card">
                    <div className="name-wrap-program-card">
                      <h3 id="hjmh-service-1">Digital Printing</h3>
                      <p>Sharp, dependable prints for everything from single copies to bulk orders.</p>
                    </div>
                    <span className="hjmh-service-action" aria-hidden="true">
                      <SiteSvg file="icon-arrow-right.svg" className="hjmh-service-action-icon" />
                    </span>
                  </div>
                </OpenServiceCategorySheetLink>
              </article>
              <article className="hjmh-service-card">
                <OpenServiceCategorySheetLink categoryId="large-format-printing" title="Large-Format Printing" className="link-program-card" aria-labelledby="hjmh-service-2">
                  <div className="image-wrap-program-card">
                    <img src="/assets/images/service-large-format-printing.webp" width={504} height={504} className="image-cover" alt="" loading="lazy" decoding="async" />
                  </div>
                  <div className="content-program-card">
                    <div className="name-wrap-program-card">
                      <h3 id="hjmh-service-2">Large-Format Printing</h3>
                      <p>Make a bigger impression with banners, vinyl prints and roll-up displays.</p>
                    </div>
                    <span className="hjmh-service-action" aria-hidden="true">
                      <SiteSvg file="icon-arrow-right.svg" className="hjmh-service-action-icon" />
                    </span>
                  </div>
                </OpenServiceCategorySheetLink>
              </article>
              <article className="hjmh-service-card">
                <OpenServiceCategorySheetLink categoryId="corporate-stationery" title="Corporate Stationery" className="link-program-card" aria-labelledby="hjmh-service-3">
                  <div className="image-wrap-program-card">
                    <img src="/assets/images/service-corporate-stationery.webp" width={504} height={504} className="image-cover" alt="" loading="lazy" decoding="async" />
                  </div>
                  <div className="content-program-card">
                    <div className="name-wrap-program-card">
                      <h3 id="hjmh-service-3">Corporate Stationery</h3>
                      <p>Present your business professionally with branded stationery.</p>
                    </div>
                    <span className="hjmh-service-action" aria-hidden="true">
                      <SiteSvg file="icon-arrow-right.svg" className="hjmh-service-action-icon" />
                    </span>
                  </div>
                </OpenServiceCategorySheetLink>
              </article>
              <article className="hjmh-service-card">
                <OpenServiceCategorySheetLink categoryId="signage" title="Signage" className="link-program-card" aria-labelledby="hjmh-service-4">
                  <div className="image-wrap-program-card">
                    <img src="/assets/images/service-signage.webp" width={504} height={504} className="image-cover" alt="" loading="lazy" decoding="async" />
                  </div>
                  <div className="content-program-card">
                    <div className="name-wrap-program-card">
                      <h3 id="hjmh-service-4">Signage</h3>
                      <p>Create visible, distinctive spaces with shopfront, indoor and directional signage.</p>
                    </div>
                    <span className="hjmh-service-action" aria-hidden="true">
                      <SiteSvg file="icon-arrow-right.svg" className="hjmh-service-action-icon" />
                    </span>
                  </div>
                </OpenServiceCategorySheetLink>
              </article>
              <article className="hjmh-service-card">
                <OpenServiceCategorySheetLink categoryId="branded-merchandise" title="Branded Merchandise" className="link-program-card" aria-labelledby="hjmh-service-5">
                  <div className="image-wrap-program-card">
                    <img src="/assets/images/illustration-branded-merchandise.webp" width={512} height={512} className="image-cover" alt="" loading="lazy" decoding="async" />
                  </div>
                  <div className="content-program-card">
                    <div className="name-wrap-program-card">
                      <h3 id="hjmh-service-5">Branded Merchandise</h3>
                      <p>Put your brand in people&apos;s hands with personalised merchandise and gifts.</p>
                    </div>
                    <span className="hjmh-service-action" aria-hidden="true">
                      <SiteSvg file="icon-arrow-right.svg" className="hjmh-service-action-icon" />
                    </span>
                  </div>
                </OpenServiceCategorySheetLink>
              </article>
              <article className="hjmh-service-card">
                <OpenServiceCategorySheetLink categoryId="promotional-materials" title="Promotional Materials" className="link-program-card" aria-labelledby="hjmh-service-6">
                  <div className="image-wrap-program-card">
                    <img src="/assets/images/service-promotional-materials.webp" width={504} height={504} className="image-cover" alt="" loading="lazy" decoding="async" />
                  </div>
                  <div className="content-program-card">
                    <div className="name-wrap-program-card">
                      <h3 id="hjmh-service-6">Promotional Materials</h3>
                      <p>Communicate your message with flyers, brochures, posters and campaign materials.</p>
                    </div>
                    <span className="hjmh-service-action" aria-hidden="true">
                      <SiteSvg file="icon-arrow-right.svg" className="hjmh-service-action-icon" />
                    </span>
                  </div>
                </OpenServiceCategorySheetLink>
              </article>
            </div>
            <Link className="hjmh-services-all" href="/services">View All Services <span aria-hidden="true">→</span></Link>
          </div>
        </section>
        <section className="section hjmh-print-feature" aria-labelledby="hjmh-print-feature-title">
          <div className="w-layout-blockcontainer main-container w-container">
            <div className="hjmh-print-feature-layout">
              <div className="hjmh-print-feature-media">
                <img src="/assets/images/featured-print-materials.webp" width={1400} height={700} loading="lazy" decoding="async" alt="An open brochure, printed postcards and an upright campaign poster in cobalt and amber." />
              </div>
              <div>
                <h2 id="hjmh-print-feature-title">Print that makes your message stand out.</h2>
                <p>Explore print and branding solutions designed to help your message make its mark.</p>
                <Link className="hjmh-print-feature-link" href="/our-works">
                  See What We’ve Done <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
        <section className="section hjmh-clients" aria-labelledby="hjmh-clients-title">
          <div className="hjmh-clients-layout">
            <div className="hjmh-clients-intro">
              <h2 id="hjmh-clients-title">Our clients<span>Across industries</span></h2>
              <p>Printing, production and branding for organisations of every size.</p>
            </div>
            <ClientLogoList />
          </div>
        </section>
        <section className="section hjmh-audiences" aria-labelledby="hjmh-audiences-title">
          <div className="w-layout-blockcontainer main-container w-container">
            <div className="hjmh-audiences-layout">
              <div className="hjmh-audiences-intro">
                <p className="label-large">Who We Serve</p>
                <h2 id="hjmh-audiences-title">Print solutions for every scale.</h2>
                <p>We support customers at every scale with solutions suited to their needs.</p>
              </div>
              <div className="w-layout-grid contact-grid">
                <article className="card-contact">
                  <SiteSvg file="audience-individuals.svg" className="hjmh-audience-icon" />
                  <h3 className="text-large text-body-bold">Individuals</h3>
                  <p className="text-small">Personal prints and gifts for special occasions.</p>
                </article>
                <article className="card-contact">
                  <SiteSvg file="audience-small-business.svg" className="hjmh-audience-icon" />
                  <h3 className="text-large text-body-bold">Small &amp; Medium Businesses</h3>
                  <p className="text-small">Stationery and promotional materials.</p>
                </article>
                <article className="card-contact">
                  <SiteSvg file="audience-corporate.svg" className="hjmh-audience-icon" />
                  <h3 className="text-large text-body-bold">Corporate Organisations</h3>
                  <p className="text-small">Branded materials for events and communications.</p>
                </article>
                <article className="card-contact">
                  <SiteSvg file="audience-government.svg" className="hjmh-audience-icon" />
                  <h3 className="text-large text-body-bold">Government Agencies</h3>
                  <p className="text-small">Printed materials for public programmes.</p>
                </article>
                <article className="card-contact">
                  <SiteSvg file="audience-large-scale.svg" className="hjmh-audience-icon" />
                  <h3 className="text-large text-body-bold">Large-scale Clients</h3>
                  <p className="text-small">Bulk printing for larger projects.</p>
                </article>
              </div>
            </div>
          </div>
        </section>
      </div>
      
    </>
  );
}
