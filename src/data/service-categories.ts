import { serviceOfferings } from "@/data/catalog";
import type { ServiceCategoryId } from "@/types/content";

export const SERVICE_CATEGORY_IDS = serviceOfferings.map((offering) => offering.id);

export function isServiceCategoryId(value: string): value is ServiceCategoryId {
  return (SERVICE_CATEGORY_IDS as string[]).includes(value);
}