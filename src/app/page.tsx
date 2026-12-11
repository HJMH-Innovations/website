import { HomePageContent } from "@/components/pages/HomePageContent";
import { SitePage } from "@/components/site/SitePage";
import { sitePages } from "@/content/pages";
import { pageMetadata } from "@/lib/site-metadata";
import "@/styles/pages/home.css";

const config = sitePages.home;

export const metadata = pageMetadata(config);

export default function HomePage() {
  return (
    <SitePage config={config}>
      <HomePageContent />
    </SitePage>
  );
}