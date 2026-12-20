"use client";

import { JobDetailPage } from "@/components/portal/JobDetailPage";
import { JobList } from "@/components/portal/JobList";
import type { RefreshNotice } from "@/components/portal/PortalHeader";
import { PortalJobSheet } from "@/components/portal/PortalJobSheet";
import { usePortalMobileLayout } from "@/components/portal/usePortalMobileLayout";
import { portalPath, type PortalAccountView } from "@/lib/portal-view";
import { useRouter } from "next/navigation";
import { useCallback, useLayoutEffect, useMemo, useRef } from "react";

export function PortalJobsView({
  account,
  view,
  selectedJobId,
  onRefresh,
  refreshing,
  refreshNotice,
}: {
  account: PortalAccountView;
  view: "active" | "completed";
  selectedJobId: string | null;
  onRefresh: () => void;
  refreshing: boolean;
  refreshNotice: RefreshNotice;
}) {
  const router = useRouter();

  const job = useMemo(
    () => (selectedJobId ? (account.jobs.find((item) => item.id === selectedJobId) ?? null) : null),
    [account.jobs, selectedJobId],
  );

  const isMobile = usePortalMobileLayout();
  const detailOpen = Boolean(job) && !isMobile;
  const listScroll = useRef<number | null>(null);

  useLayoutEffect(() => {
    if (isMobile) return;
    if (detailOpen) {
      listScroll.current = window.scrollY;
      window.scrollTo({ top: 0, behavior: "instant" });
    } else if (listScroll.current !== null) {
      window.scrollTo({ top: listScroll.current, behavior: "instant" });
      listScroll.current = null;
    }
  }, [detailOpen, isMobile]);

  const closeSheet = useCallback(() => {
    router.push(
      portalPath({
        view: view === "completed" ? "completed" : undefined,
      }),
      { scroll: false },
    );
  }, [router, view]);

  if (job && !isMobile) {
    return <JobDetailPage accountName={account.name} job={job} />;
  }

  return (
    <>
      <JobList account={account} view={view} />
      {isMobile ? (
        <PortalJobSheet
          open={Boolean(job)}
          accountName={account.name}
          job={job}
          onClose={closeSheet}
          onRefresh={onRefresh}
          refreshing={refreshing}
          refreshNotice={refreshNotice}
        />
      ) : null}
    </>
  );
}
