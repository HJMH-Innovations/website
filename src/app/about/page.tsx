import { AboutPageContent } from "@/components/pages/AboutPageContent";
import { SitePage } from "@/components/site/SitePage";
import { sitePages } from "@/content/pages";
import { pageMetadata } from "@/lib/site-metadata";
import "@/styles/pages/about.css";

const config = sitePages.about;

export const metadata = pageMetadata(config);

export default function AboutPage() {
  return (
    <SitePage config={config}>
      <AboutPageContent />
    </SitePage>
  );
}