"use client";

import { useSyncExternalStore } from "react";

function subscribe() {
  return () => {};
}

function getYear() {
  return new Date().getFullYear();
}

export function FooterYear() {
  const year = useSyncExternalStore(subscribe, getYear, () => 2026);
  return year;
}