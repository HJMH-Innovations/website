import { SiteSvg } from "@/components/decor/SiteSvg";

export function WorksHero() {
  return (
    <header className="section hero-food-section works-hero">
      <div className="w-layout-blockcontainer main-container w-container">
        <div className="headline-hero">
          <div className="label-master">
            <span className="label-small">Our Works</span>
          </div>
          <h1>What we have done</h1>
          <p>Explore examples of the printing, production and branding we offer, from business stationery to large displays.</p>
        </div>
      </div>
      <SiteSvg file="works-hero.svg" className="hero-bg w-embed" />
    </header>
  );
}