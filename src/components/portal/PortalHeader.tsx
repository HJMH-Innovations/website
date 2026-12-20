"use client";

import { PortalLockButton } from "@/components/portal/PortalLockButton";
import { PortalLogo } from "@/components/portal/PortalChrome";
import { portalPath } from "@/lib/portal-view";
import Link, { useLinkStatus } from "next/link";

export function PortalNavigationHint() {
  const { pending } = useLinkStatus();
  return pending ? <span hidden data-portal-link-pending /> : null;
}

export function PortalHeader({
  slug,
  loading,
  onRefresh,
  refreshNotice,
  share = false,
}: {
  slug?: string;
  loading: boolean;
  onRefresh: () => void;
  refreshNotice: RefreshNotice;
  share?: boolean;
}) {
  return (
    <header className="portal-header" data-loading={loading}>
      <div className="portal-header-inner">
        {share ? (
          <span className="portal-brand">
            <PortalLogo />
          </span>
        ) : (
          <Link className="portal-brand" href={portalPath()} aria-label="Your jobs" scroll={false}>
            <PortalLogo />
            <PortalNavigationHint />
          </Link>
        )}
        <p className="portal-header-name">HJMH Innovations</p>
        <div className="portal-header-actions">
          <PortalRefreshButton pending={loading} onRefresh={onRefresh} />
          {share ? (
            <Link className="portal-header-login" href={portalPath()} aria-label="Login to your portal">
              Login
            </Link>
          ) : slug ? (
            <PortalLockButton slug={slug} />
          ) : null}
        </div>
      </div>
      <PortalRefreshToast notice={refreshNotice} />
      <div className="portal-navigation-loader" aria-hidden="true"><span /></div>
    </header>
  );
}

export function PortalRefreshButton({
  pending,
  onRefresh,
}: {
  pending: boolean;
  onRefresh: () => void;
}) {
  return (
    <button
      type="button"
      className="portal-refresh"
      aria-label="Refresh order details"
      title="Refresh order details"
      aria-busy={pending}
      disabled={pending}
      onClick={onRefresh}
    >
      <RefreshIcon />
    </button>
  );
}

function RefreshIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M13.707 1.293a1 1 0 0 1 0 1.414L12.405 4.01A9 9 0 1 1 3 13a1 1 0 1 1 2 0 7 7 0 1 0 7.427-6.987l1.28 1.28a1 1 0 0 1-1.414 1.414l-3-3a1 1 0 0 1 0-1.414l3-3a1 1 0 0 1 1.414 0"
        fill="currentColor"
      />
    </svg>
  );
}

export type RefreshNotice = "success" | "error" | null;

export function PortalRefreshToast({ notice }: { notice: RefreshNotice }) {
  return (
    <div className="portal-refresh-announcement" role="status" aria-live="polite" aria-atomic="true">
      {notice ? (
        <span className="portal-refresh-toast" data-result={notice}>
          {notice === "success" ? "Order details refreshed" : "Couldn’t refresh order details"}
        </span>
      ) : null}
    </div>
  );
}
