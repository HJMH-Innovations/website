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
  share = false,
}: {
  slug?: string;
  loading: boolean;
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
        {share ? (
          <Link className="portal-header-login" href={portalPath()} aria-label="Login to your portal">
            Login
          </Link>
        ) : slug ? (
          <PortalLockButton slug={slug} />
        ) : null}
      </div>
      <div className="portal-navigation-loader" aria-hidden="true"><span /></div>
    </header>
  );
}
