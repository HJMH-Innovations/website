"use client";

import { portalLock, loadPortalTokens } from "@/lib/portal-api";
import { portalPath } from "@/lib/portal-view";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function PortalLockButton({ slug }: { slug: string }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  async function onLock() {
    if (pending) return;
    setPending(true);
    const tokens = loadPortalTokens();
    try {
      if (tokens) await portalLock(slug, tokens);
    } finally {
      setPending(false);
      router.replace(portalPath());
      router.refresh();
    }
  }

  return (
    <button className="portal-lock" type="button" disabled={pending} onClick={() => void onLock()}>
      {pending ? "Locking…" : "Lock portal"}
    </button>
  );
}