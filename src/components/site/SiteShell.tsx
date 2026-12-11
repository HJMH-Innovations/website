"use client";

import { ServiceCategorySheetProvider } from "@/components/sheets/ServiceCategorySheetProvider";
import type { SitePageConfig } from "@/content/pages";
import type { ReactNode } from "react";
import { ClientNavigationMarker } from "./ClientNavigationMarker";
import { HeroVideoBoot } from "./HeroVideoBoot";
import { PageMotion } from "./PageMotion";

type SiteShellProps = {
  config: SitePageConfig;
  children: ReactNode;
};

export function SiteShell({ config, children }: SiteShellProps) {
  return (
    <ServiceCategorySheetProvider pageId={config.pageId}>
      <ClientNavigationMarker />
      {config.heroVideo ? <HeroVideoBoot /> : null}
      {children}
      <PageMotion pageId={config.pageId} />
    </ServiceCategorySheetProvider>
  );
}