import type gsap from "gsap";
import type { ScrollTrigger } from "gsap/ScrollTrigger";
import { animateBlurIn, animateClientDirectory, scrollBatchReveal } from "./reveals";

export function animateWorks(gsapApi: typeof gsap, scrollTrigger: typeof ScrollTrigger) {
  animateClientDirectory(gsapApi, scrollTrigger);

  if (!window.location.hash) {
    animateBlurIn(gsapApi, ".works-hero .headline-hero > *", { stagger: 0.1, y: 26 });
  }

  scrollBatchReveal(gsapApi, scrollTrigger, ".works-results > h2, .works-results > .works-note", "top 92%", {
    y: 20,
    duration: 0.6,
    stagger: 0.08,
    ease: "power3.out",
  });

  scrollBatchReveal(gsapApi, scrollTrigger, ".work-card", "top 90%", {
    y: 36,
    duration: 0.72,
    stagger: 0.1,
    ease: "power3.out",
  });

  const media = gsapApi.matchMedia();
  media.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
    const listeners = new AbortController();

    for (const card of document.querySelectorAll(".work-card")) {
      const rotate = gsapApi.quickTo(card, "rotation", { duration: 0.4, ease: "power2.out" });
      const lift = gsapApi.quickTo(card, "y", { duration: 0.4, ease: "power2.out" });
      const options = { signal: listeners.signal };

      card.addEventListener(
        "pointerenter",
        () => {
          rotate(2);
          lift(-4);
        },
        options,
      );
      card.addEventListener(
        "pointerleave",
        () => {
          rotate(0);
          lift(0);
        },
        options,
      );
    }

    return () => listeners.abort();
  });
}
