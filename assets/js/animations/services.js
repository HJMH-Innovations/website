import { animateHero } from "./hero.js";

export function animateServices(gsap, ScrollTrigger) {
  animateHero(gsap, ".services-hero-copy > *");

  ScrollTrigger.batch(document.querySelectorAll(".service-offering"), {
    start: "top 90%",
    once: true,
    onEnter(cards) {
      const illustrations = cards.map((card) => card.querySelector(".service-offering-illustration"));
      const captions = cards.map((card) => card.querySelector(".service-offering-body"));

      gsap.timeline({ defaults: { clearProps: "opacity,transform" } })
        .from(illustrations, {
          y: 56,
          rotation: (index) => index % 2 === 0 ? -12 : 12,
          scale: 0.85,
          opacity: 0,
          duration: 0.95,
          stagger: 0.13,
          ease: "back.out(1.4)",
        })
        .from(captions, {
          y: 22,
          opacity: 0,
          duration: 0.65,
          stagger: 0.13,
          ease: "power3.out",
        }, "<0.2");
    },
  });
}
