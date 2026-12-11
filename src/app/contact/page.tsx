import { ContactPage as ContactPageView } from "@/components/pages/ContactPage";
import { SitePage } from "@/components/site/SitePage";
import { sitePages } from "@/content/pages";
import { pageMetadata } from "@/lib/site-metadata";

const config = sitePages.contact;

export const metadata = pageMetadata(config);

export default function ContactRoutePage() {
  return (
    <SitePage config={config}>
      <ContactPageView />
    </SitePage>
  );
}