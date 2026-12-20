import { PortalJobsView } from "@/components/portal/PortalJobsView";
import { PortalContactBand } from "@/components/portal/PortalChrome";
import { PortalHeader } from "@/components/portal/PortalHeader";
import type { PortalAccountView } from "@/lib/portal-view";
import { Suspense } from "react";

export function PortalAccount({
  account,
  view,
  selectedJobId,
  loading,
  error,
  onRetry,
  onRefresh,
  refreshing,
}: {
  account: PortalAccountView;
  view: "active" | "completed";
  selectedJobId: string | null;
  loading: boolean;
  error: string | null;
  onRetry: () => void;
  onRefresh: () => void;
  refreshing: boolean;
}) {
  return (
    <>
      <Suspense fallback={<header className="portal-header" />}>
        <PortalHeader slug={account.slug} loading={loading} />
      </Suspense>
      <main className="portal-shell" aria-busy={loading}>
        {error ? (
          <div className="portal-navigation-error" role="alert">
            <p>{error}</p>
            <button className="portal-clear" type="button" onClick={onRetry}>Try again</button>
          </div>
        ) : null}
        <Suspense fallback={<div className="portal-account portal-empty">Loading jobs…</div>}>
          <PortalJobsView
            account={account}
            view={view}
            selectedJobId={selectedJobId}
            onRefresh={onRefresh}
            refreshing={refreshing}
          />
        </Suspense>
      </main>
      <PortalContactBand contact={account.contact} />
    </>
  );
}
