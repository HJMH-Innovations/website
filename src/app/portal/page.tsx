import type { Metadata } from "next";
import { Suspense } from "react";
import { PortalApp } from "@/components/portal/PortalApp";
import { PortalOpening } from "@/components/portal/PortalChrome";

export const metadata: Metadata = {
  title: { absolute: "Client portal | HJMH Innovations Limited" },
  robots: { index: false, follow: false },
};

type PortalPageProps = {
  searchParams: Promise<{
    id?: string | string[];
    view?: string | string[];
    job?: string | string[];
  }>;
};

export default function PortalIndexPage({ searchParams }: PortalPageProps) {
  return (
    <Suspense fallback={<PortalOpening />}>
      <PortalApp searchParams={searchParams} />
    </Suspense>
  );
}