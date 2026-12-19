"use client";

import { useSyncExternalStore } from "react";

const MOBILE_LAYOUT_QUERY = "(max-width: 720px)";

function subscribe(onStoreChange: () => void) {
  const media = window.matchMedia(MOBILE_LAYOUT_QUERY);
  media.addEventListener("change", onStoreChange);
  return () => media.removeEventListener("change", onStoreChange);
}

function getSnapshot() {
  return window.matchMedia(MOBILE_LAYOUT_QUERY).matches;
}

function getServerSnapshot() {
  return false;
}

/** True when job details should use the bottom sheet (mobile). */
export function usePortalMobileLayout() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}