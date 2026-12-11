"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef } from "react";

declare global {
  interface Window {
    __hjmhClientNavigation?: boolean;
  }
}

/** Set after the first in-app route change so home hero boot skips the full-page blue gate. */
export function ClientNavigationMarker() {
  const pathname = usePathname();
  const isFirstRender = useRef(true);

  useLayoutEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    window.__hjmhClientNavigation = true;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}