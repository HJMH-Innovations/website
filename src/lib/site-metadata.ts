import type { Metadata } from "next";
import type { SitePageConfig } from "@/content/pages";

export function pageMetadata(config: SitePageConfig): Metadata {
  return {
    title: { absolute: config.title },
    description: config.description,
    openGraph: {
      title: config.title,
      description: config.description,
    },
    twitter: {
      title: config.title,
      description: config.description,
    },
  };
}