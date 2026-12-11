import { ServicesCatalogue } from "./ServicesCatalogue";
import { ServicesHero } from "./ServicesHero";

export function ServicesPage() {
  return (
    <main>
      <ServicesHero />
      <ServicesCatalogue />
    </main>
  );
}