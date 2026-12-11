"use client";

import { notifyMotionUnlock } from "@/lib/animations/ready";
import { useLayoutEffect } from "react";

export function HeroVideoBoot() {
  useLayoutEffect(() => {
    const root = document.documentElement;

    const releaseOnly = () => {
      root.classList.remove("awaiting-hero-video");
      notifyMotionUnlock();
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || window.__hjmhClientNavigation) {
      releaseOnly();
      return;
    }

    root.classList.add("awaiting-hero-video");

    const release = () => {
      root.classList.remove("awaiting-hero-video");
      notifyMotionUnlock();
      window.clearTimeout(deadline);
      document.removeEventListener("loadeddata", onVideoEvent, true);
      document.removeEventListener("error", onVideoEvent, true);
    };
    const onVideoEvent = (event: Event) => {
      const target = event.target;
      if (target instanceof HTMLVideoElement && target.closest("video[data-hero-video]")) {
        release();
      }
    };
    const deadline = window.setTimeout(release, 1800);
    document.addEventListener("loadeddata", onVideoEvent, true);
    document.addEventListener("error", onVideoEvent, true);

    return release;
  }, []);

  return null;
}