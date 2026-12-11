import { isServiceCategoryId } from "@/data/service-categories";
import type { ServiceCategoryId } from "@/types/content";

export function parseServiceCategoryFromHref(href: string): ServiceCategoryId | null {
  if (!href) return null;
  try {
    const url = new URL(href, "https://hjmh.local");
    if (url.pathname !== "/services") return null;
    const slug = url.hash.slice(1);
    return isServiceCategoryId(slug) ? slug : null;
  } catch {
    return null;
  }
}

export function getServiceCategoryHash(): ServiceCategoryId | null {
  const slug = window.location.hash.slice(1);
  return isServiceCategoryId(slug) ? slug : null;
}

/** Removes service-category hashes from the URL (avoids scroll anchors like #large-format-printing). */
export function stripServiceCategoryHash() {
  const slug = window.location.hash.slice(1);
  if (!isServiceCategoryId(slug)) return;
  const url = new URL(window.location.href);
  url.hash = "";
  history.replaceState(null, "", url);
}