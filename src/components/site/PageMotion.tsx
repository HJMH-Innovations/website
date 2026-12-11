"use client";

import type { SitePageId } from "@/content/pages";
import { runPageAnimations } from "@/lib/animations";
import { scheduleScrollRefresh, whenMotionReady } from "@/lib/animations/ready";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect } from "react";

type PageMotionProps = {
  pageId: SitePageId;
};

export function PageMotion({ pageId }: PageMotionProps) {
  useLayoutEffect(() => {
    document.body.dataset.sitePage = pageId;

    const root = document.documentElement;
    if (!root.classList.contains("w-mod-js")) {
      root.classList.add("w-mod-js");
      if ("ontouchstart" in window) root.classList.add("w-mod-touch");
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      return () => {
        delete document.body.dataset.sitePage;
      };
    }

    gsap.registerPlugin(ScrollTrigger);
    gsap.config({ force3D: true, nullTargetWarn: false });
    ScrollTrigger.config({ ignoreMobileResize: true });

    let context: gsap.Context | undefined;
    let cancelled = false;

    void whenMotionReady(pageId).then(() => {
      if (cancelled) return;
      context = gsap.context(() => {
        runPageAnimations(pageId, gsap, ScrollTrigger);
        scheduleScrollRefresh(ScrollTrigger);
      });
    });

    return () => {
      cancelled = true;
      context?.revert();
      delete document.body.dataset.sitePage;
    };
  }, [pageId]);

  return null;
}