import { animateHero } from "./hero.js";

export function animateWorks(gsap) {
  animateHero(gsap, ".works-hero .headline-hero > *");
  const media = gsap.matchMedia();

  media.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
    const listeners = new AbortController();

    for (const card of document.querySelectorAll(".work-card")) {
      const rotate = gsap.quickTo(card, "rotation", { duration: 0.4, ease: "power2.out" });
      const lift = gsap.quickTo(card, "y", { duration: 0.4, ease: "power2.out" });
      const options = { signal: listeners.signal };

      card.addEventListener("pointerenter", () => {
        rotate(2);
        lift(-4);
      }, options);
      card.addEventListener("pointerleave", () => {
        rotate(0);
        lift(0);
      }, options);
    }

    return () => listeners.abort();
  });
}
