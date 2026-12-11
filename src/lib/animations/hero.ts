import type gsap from "gsap";

export function animateHero(gsapApi: typeof gsap, selector: string) {
  if (typeof window !== "undefined" && window.location.hash) return;

  gsapApi.from(selector, {
    y: 32,
    opacity: 0,
    duration: 0.72,
    stagger: 0.11,
    ease: "power3.out",
    clearProps: "opacity,transform",
  });
}