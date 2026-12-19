import type { Metadata } from "next";
import { Suspense } from "react";
import { PortalApp } from "@/components/portal/PortalApp";
import { PortalOpening } from "@/components/portal/PortalChrome";

export const metadata: Metadata = {
  title: { absolute: "Track your orders | HJMH Innovations Limited" },
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

type TrackPageProps = {
  searchParams: Promise<{
    id?: string | string[];
    view?: string | string[];
    job?: string | string[];
  }>;
};

export default function TrackPage({ searchParams }: TrackPageProps) {
  return (
    <Suspense fallback={<PortalOpening />}>
      <PortalApp searchParams={searchParams} track />
    </Suspense>
  );
}
