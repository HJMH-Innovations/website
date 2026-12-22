import { WorkDetailSheetProvider } from "@/components/sheets/WorkDetailSheet";
import { ClientLogoList } from "@/components/site/ClientLogoList";
import { WorksGallery } from "./WorksGallery";
import { WorksHero } from "./WorksHero";

export function WorksPage() {
  return (
    <main>
      <WorksHero />
      <WorkDetailSheetProvider>
        <WorksGallery />
      </WorkDetailSheetProvider>
      <section id="our-clients" className="section hjmh-client-directory" aria-labelledby="works-clients-title">
        <div className="w-layout-blockcontainer main-container w-container">
          <h2 id="works-clients-title">Our Clients</h2>
          <ClientLogoList />
        </div>
      </section>
    </main>
  );
}
