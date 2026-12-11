import { ServicesPage as ServicesPageView } from "@/components/pages/ServicesPage";
import { SitePage } from "@/components/site/SitePage";
import { sitePages } from "@/content/pages";
import { pageMetadata } from "@/lib/site-metadata";

const config = sitePages.services;

export const metadata = pageMetadata(config);

export default function ServicesRoutePage() {
  return (
    <SitePage config={config}>
      <ServicesPageView />
    </SitePage>
  );
}