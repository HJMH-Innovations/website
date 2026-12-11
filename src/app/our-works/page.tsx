import { WorksPage as WorksPageView } from "@/components/pages/WorksPage";
import { SitePage } from "@/components/site/SitePage";
import { sitePages } from "@/content/pages";
import { pageMetadata } from "@/lib/site-metadata";

const config = sitePages["our-works"];

export const metadata = pageMetadata(config);

export default function OurWorksPage() {
  return (
    <SitePage config={config}>
      <WorksPageView />
    </SitePage>
  );
}