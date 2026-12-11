import type gsap from "gsap";
import type { ScrollTrigger } from "gsap/ScrollTrigger";
import { animateBlurIn } from "./reveals";

export function animateServices(gsapApi: typeof gsap, scrollTrigger: typeof ScrollTrigger) {
  if (!window.location.hash) {
    animateBlurIn(gsapApi, ".services-hero-copy > *", { stagger: 0.11, y: 28 });
  }

  const cards = gsapApi.utils.toArray<HTMLElement>(".service-offering");
  for (const [index, card] of cards.entries()) {
    const illustration = card.querySelector<HTMLElement>(".service-offering-illustration");
    const captionLines = Array.from(card.querySelectorAll<HTMLElement>(".service-offering-body > *"));

    scrollTrigger.create({
      trigger: card,
      start: "top 88%",
      once: true,
      onEnter: () => {
        const timeline = gsapApi.timeline({ defaults: { clearProps: "opacity,transform,filter" } });

        if (illustration) {
          timeline.from(illustration, {
            y: 56,
            rotation: index % 2 === 0 ? -12 : 12,
            scale: 0.85,
            opacity: 0,
            duration: 0.95,
            ease: "back.out(1.4)",
          });
        }

        if (captionLines.length) {
          timeline.from(
            captionLines,
            {
              y: 22,
              opacity: 0,
              filter: "blur(6px)",
              duration: 0.62,
              stagger: 0.08,
              ease: "power3.out",
            },
            illustration ? "-=0.42" : 0,
          );
        }
      },
    });
  }
}