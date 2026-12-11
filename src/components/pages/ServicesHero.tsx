import { SiteSvg } from "@/components/decor/SiteSvg";

export function ServicesHero() {
  return (
    <header className="section hero-day-section services-hero">
      <div className="services-shell services-hero-layout">
        <div className="headline-hero services-hero-copy">
          <div className="label-master">
            <p className="label-small">Our Services</p>
          </div>
          <h1>Everything your brand needs in print.</h1>
          <p>
            From everyday printing to large-format displays and branded merchandise, we help you communicate, promote and
            present your brand professionally.
          </p>
          <a className="services-button" href="#catalogue">
            Explore the catalogue <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
      <SiteSvg file="services-hero.svg" className="hero-bg w-embed" />
    </header>
  );
}