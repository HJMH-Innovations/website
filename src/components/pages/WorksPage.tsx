import { WorkDetailSheetProvider } from "@/components/sheets/WorkDetailSheet";
import { WorksGallery } from "./WorksGallery";
import { WorksHero } from "./WorksHero";

export function WorksPage() {
  return (
    <main>
      <WorksHero />
      <WorkDetailSheetProvider>
        <WorksGallery />
      </WorkDetailSheetProvider>
    </main>
  );
}