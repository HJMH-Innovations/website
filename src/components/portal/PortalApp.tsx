import { PortalAppClient } from "@/components/portal/PortalAppClient";
import { PortalOpening } from "@/components/portal/PortalChrome";
import { connection } from "next/server";
import { Suspense } from "react";

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export async function PortalApp({
  searchParams,
  track = false,
}: {
  track?: boolean;
  searchParams: Promise<{
    id?: string | string[];
    view?: string | string[];
    job?: string | string[];
  }>;
}) {
  await connection();
  const params = await searchParams;
  const shareToken = track ? first(params.id)?.trim() || null : null;
  const view = first(params.view) === "completed" ? "completed" : "active";
  const selectedJobId = track ? null : (first(params.job) ?? null);

  return (
    <Suspense fallback={<PortalOpening />}>
      <PortalAppClient shareToken={shareToken} view={view} selectedJobId={selectedJobId} track={track} />
    </Suspense>
  );
}
