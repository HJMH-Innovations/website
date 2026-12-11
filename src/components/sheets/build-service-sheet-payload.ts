import { serviceDetails, serviceGalleries, serviceOfferings } from "@/data/catalog";
import type { ServiceCategoryId, SheetPayload } from "@/types/content";

export function buildServiceSheetPayload(id: ServiceCategoryId, title?: string): SheetPayload | null {
  const details = serviceDetails[id];
  if (!details) return null;
  const offering = serviceOfferings.find((item) => item.id === id);
  return {
    ...details,
    title: title ?? offering?.title ?? id,
    gallery: serviceGalleries[id],
  };
}