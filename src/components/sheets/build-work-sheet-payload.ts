import { serviceGalleries, workConcepts, workSheetPreparation } from "@/data/catalog";
import type { ServiceCategoryId, SheetPayload } from "@/types/content";

type WorkSheetHint = {
  title?: string;
  categoryLabel?: string;
  imageFile?: string;
};

export function buildWorkSheetPayload(id: ServiceCategoryId, hint: WorkSheetHint = {}): SheetPayload | null {
  const concept = workConcepts[id];
  if (!concept) return null;
  return {
    ...concept,
    title: hint.title ?? id,
    subtitle: hint.categoryLabel ? `Illustrative concept · ${hint.categoryLabel}` : "Illustrative concept",
    image: hint.imageFile ?? "",
    gallery: serviceGalleries[id],
    preparation: workSheetPreparation,
  };
}