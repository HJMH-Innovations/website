import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@/styles/service-sheet.css";
import "@/styles/portal.css";

export const metadata: Metadata = {
  title: { absolute: "Client portal | HJMH Innovations Limited" },
  description: "Open your HJMH Innovations client portal to see the status of your printing and production jobs.",
  robots: { index: false, follow: false },
};

export default function PortalLayout({ children }: { children: ReactNode }) {
  return <div className="portal-root">{children}</div>;
}
