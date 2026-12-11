import type { SitePageConfig } from "@/content/pages";
import type { ReactNode } from "react";
import { Closing } from "./Closing";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";
import { SiteShell } from "./SiteShell";

type SitePageProps = {
  config: SitePageConfig;
  children: ReactNode;
};

export function SitePage({ config, children }: SitePageProps) {
  return (
    <SiteShell config={config}>
      <Navbar />
      <div key={config.pageId} className="hjmh-page-enter">
        {children}
        <Closing pageId={config.pageId} />
        <Footer />
      </div>
    </SiteShell>
  );
}