import Link from "next/link";
import type { SitePageId } from "@/content/pages";

type ClosingProps = {
  pageId: SitePageId;
  inSheet?: boolean;
  description?: string;
};

export function Closing({ pageId, inSheet = false, description }: ClosingProps) {
  const headingId = inSheet ? "service-sheet-closing-title" : "hjmh-closing-title";
  return (
    <section className="section hjmh-closing" aria-labelledby={headingId}>
      <div className="w-layout-blockcontainer main-container w-container">
        <div className="hjmh-closing-panel">
          <div>
            <h2 id={headingId}>Let’s bring your next idea to print.</h2>
            <p>
              {description ?? "Tell us what you need, and we’ll help you find the right print or branding solution."}
            </p>
          </div>
          <div className="hjmh-closing-actions">
            {!inSheet && pageId !== "services" ? (
              <Link href="/services">Explore Our Services <span aria-hidden="true">→</span></Link>
            ) : null}
            {!inSheet && pageId === "services" ? (
              <Link href="#catalogue">Explore Our Services <span aria-hidden="true">→</span></Link>
            ) : null}
            <Link className="hjmh-closing-primary" href="/contact">
              Contact Us <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}