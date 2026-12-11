import type gsap from "gsap";
import type { ScrollTrigger } from "gsap/ScrollTrigger";
import { animateBlurIn, scrollBatchReveal } from "./reveals";

export function animateContact(gsapApi: typeof gsap, scrollTrigger?: typeof ScrollTrigger) {
  animateBlurIn(gsapApi, ".contact-intro > *", { stagger: 0.1, y: 24 });
  animateBlurIn(gsapApi, ".contact-address-card > *", { delay: 0.15, stagger: 0.08, y: 14 });

  if (scrollTrigger) {
    scrollBatchReveal(gsapApi, scrollTrigger, ".contact-planning > *", "top 88%", {
      y: 22,
      duration: 0.65,
      stagger: 0.08,
      ease: "power3.out",
    });
    scrollBatchReveal(gsapApi, scrollTrigger, ".contact-sample > *", "top 88%", {
      y: 22,
      duration: 0.65,
      stagger: 0.07,
      ease: "power3.out",
    });
  }

  gsapApi.from(".contact-address-card", {
    y: 32,
    scale: 0.97,
    opacity: 0,
    duration: 0.8,
    delay: 0.12,
    ease: "power3.out",
    clearProps: "opacity,transform",
  });

  const hero = document.querySelector(".contact-hero");
  const content = document.querySelector(".contact-content");
  if (!hero || !content) return;

  gsapApi.to(hero, {
    "--contact-hero-shade": 0.88,
    ease: "none",
    scrollTrigger: {
      trigger: content,
      start: () => `top ${Math.min((hero as HTMLElement).offsetHeight, window.innerHeight * 0.85)}px`,
      end: "top top",
      scrub: 0.35,
    },
  });
}