import type { SitePageId } from "@/content/pages";
import type { ScrollTrigger } from "gsap/ScrollTrigger";

const MOTION_UNLOCK = "hjmh:motion-unlock";

export function notifyMotionUnlock() {
  window.dispatchEvent(new Event(MOTION_UNLOCK));
}

/** Wait until layout, fonts, and (on home) hero video unlock are ready before GSAP measures. */
export function whenMotionReady(pageId: SitePageId): Promise<void> {
  return new Promise((resolve) => {
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
    };

    const waitHero = () => {
      if (pageId !== "home" || !document.documentElement.classList.contains("awaiting-hero-video")) {
        finish();
        return;
      }
      const onUnlock = () => finish();
      window.addEventListener(MOTION_UNLOCK, onUnlock, { once: true });
      window.setTimeout(finish, 2200);
    };

    if (document.readyState === "complete") waitHero();
    else window.addEventListener("load", waitHero, { once: true });
  });
}

export function scheduleScrollRefresh(scrollTrigger: typeof ScrollTrigger) {
  const refresh = () => scrollTrigger.refresh();

  requestAnimationFrame(refresh);
  void document.fonts?.ready.then(refresh);

  const pending: HTMLImageElement[] = [];
  for (const img of document.querySelectorAll("img")) {
    if (!img.complete) pending.push(img);
  }
  if (!pending.length) return;

  let left = pending.length;
  const done = () => {
    left -= 1;
    if (left <= 0) refresh();
  };
  for (const img of pending) {
    img.addEventListener("load", done, { once: true });
    img.addEventListener("error", done, { once: true });
  }
}