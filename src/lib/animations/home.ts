import type gsap from "gsap";
import type { ScrollTrigger } from "gsap/ScrollTrigger";
import { animateBlurIn, scrollBatchReveal } from "./reveals";

export function animateHome(gsapApi: typeof gsap, scrollTrigger: typeof ScrollTrigger) {
  animateBlurIn(gsapApi, ".content-hero-home > *", { stagger: 0.11, y: 28 });
  animateBlurIn(gsapApi, ".map-card", { delay: 0.35, y: 24 });

  scrollBatchReveal(gsapApi, scrollTrigger, ".hjmh-overview .wrap-about-home > *", "top 88%", {
    y: 26,
    duration: 0.7,
    stagger: 0.1,
    ease: "power3.out",
  });

  animateOverviewFeatureCards(gsapApi, scrollTrigger);

  scrollBatchReveal(gsapApi, scrollTrigger, ".philosophy-section .left-column > *", "top 88%", {
    y: 28,
    duration: 0.7,
    stagger: 0.09,
    ease: "power2.out",
  });

  scrollBatchReveal(gsapApi, scrollTrigger, ".philosophy-section .content-column > *", "top 88%", {
    y: 28,
    duration: 0.7,
    stagger: 0.09,
    ease: "power2.out",
  });

  scrollBatchReveal(gsapApi, scrollTrigger, ".hjmh-print-feature-layout > *:not(.hjmh-print-feature-media)", "top 88%", {
    y: 26,
    duration: 0.68,
    stagger: 0.1,
    ease: "power3.out",
  });

  scrollBatchReveal(gsapApi, scrollTrigger, ".hjmh-services-intro > *", "top 90%", {
    y: 24,
    duration: 0.65,
    stagger: 0.09,
    ease: "power3.out",
  });

  scrollBatchReveal(gsapApi, scrollTrigger, ".hjmh-service-card", "top 92%", {
    y: 28,
    duration: 0.65,
    stagger: 0.11,
    ease: "power2.out",
  });

  scrollBatchReveal(gsapApi, scrollTrigger, ".hjmh-clients-intro > *", "top 92%", {
    y: 22,
    filter: "blur(6px)",
    duration: 0.75,
    stagger: 0.13,
    ease: "power3.out",
  });

  const clientMotion = gsapApi.matchMedia();
  clientMotion.add("(min-width: 1100px) and (prefers-reduced-motion: no-preference)", () => {
    animateDesktopClientLogos(gsapApi);
  });
  clientMotion.add("(width < 1100px) and (prefers-reduced-motion: no-preference)", () => {
    animateMobileClientLogos(gsapApi);
  });

  scrollBatchReveal(gsapApi, scrollTrigger, ".hjmh-audiences .card-contact", "top 88%", {
    y: -48,
    rotation: (index: number) => (index % 2 === 0 ? -4 : 4),
    duration: 0.7,
    stagger: 0.1,
    ease: "back.out(1.2)",
  });
}

function animateDesktopClientLogos(gsapApi: typeof gsap) {
  const cards = gsapApi.utils.toArray<HTMLElement>(".hjmh-client-logo-card");
  const topRow = cards.slice(0, 10);
  const lowerRows = [cards.slice(10, 14), cards.slice(14, 18)];
  const middle = topRow.length / 2;
  const topPairs = topRow.slice(middle).map((card, index) => [topRow[middle - 1 - index], card]);
  const lowerPairs = lowerRows.flatMap(([leftEdge, leftInner, rightInner, rightEdge]) => [
    [leftInner, rightInner],
    [leftEdge, rightEdge],
  ]);

  gsapApi.set(cards, {
    autoAlpha: 0,
    x: (index: number) => index < middle ? 14 : index < topRow.length ? -14 : 0,
    y: (index: number) => index < topRow.length ? 12 : -20,
    scale: 0.93,
  });

  const timeline = gsapApi.timeline({
    defaults: { duration: 0.48, ease: "power2.out" },
    scrollTrigger: {
      trigger: ".hjmh-clients",
      start: "top 92%",
      end: "center center",
      scrub: true,
    },
  });

  [...topPairs, ...lowerPairs].forEach((pair, index) => {
    timeline.to(pair, { autoAlpha: 1, x: 0, y: 0, scale: 1 }, index * 0.42);
  });
}

function animateMobileClientLogos(gsapApi: typeof gsap) {
  const tiles = gsapApi.utils.toArray<HTMLElement>(".hjmh-client-logo");

  tiles.forEach((tile, index) => {
    gsapApi.fromTo(tile, {
      autoAlpha: 0,
      y: -54,
      rotation: index % 2 === 0 ? -5 : 5,
    }, {
      keyframes: [
        { autoAlpha: 1, y: -39, duration: 0.22, ease: "power1.in" },
        { y: 4, rotation: 0, duration: 0.32, ease: "power2.in" },
        { y: -2, duration: 0.15, ease: "power2.out" },
        { y: 0, duration: 0.2, ease: "sine.inOut" },
      ],
      delay: (index % 6) * 0.055,
      clearProps: "opacity,visibility,transform",
      scrollTrigger: { trigger: tile, start: "top 93%", once: true },
    });
  });
}

function animateOverviewFeatureCards(gsapApi: typeof gsap, scrollTrigger: typeof ScrollTrigger) {
  const cards = gsapApi.utils.toArray<HTMLElement>(".hjmh-overview .feature-card");
  if (!cards.length) return;

  const cardMeta = cards.map((card, index) => ({
    card,
    icon: card.querySelector<HTMLElement>(".icon-feature-card"),
    captionLines: Array.from(card.querySelectorAll<HTMLElement>(".text-wrap-feature-card > *")),
    tilt: index % 2 === 0 ? -14 : 14,
    hoverTilt: index % 2 === 0 ? -8 : 8,
  }));

  const grid = document.querySelector(".hjmh-overview .features-grid");
  if (grid) {
    scrollTrigger.create({
      trigger: grid,
      start: "top 90%",
      once: true,
      onEnter: () => {
        const master = gsapApi.timeline({ defaults: { clearProps: "opacity,transform,filter" } });

        const iconStagger = 0.2;

        cardMeta.forEach(({ icon, captionLines, tilt }, index) => {
          const iconAt = index * iconStagger;

          if (icon) {
            master.from(
              icon,
              {
                y: 52,
                rotation: tilt,
                scale: 0.84,
                opacity: 0,
                duration: 0.95,
                ease: "back.out(1.4)",
                transformOrigin: "50% 100%",
              },
              iconAt,
            );
          }

          if (captionLines.length) {
            master.from(
              captionLines,
              {
                y: 18,
                opacity: 0,
                filter: "blur(5px)",
                duration: 0.42,
                stagger: 0.05,
                ease: "power3.out",
              },
              icon ? iconAt + 0.28 : iconAt,
            );
          }
        });
      },
    });
  }

  const media = gsapApi.matchMedia();
  media.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
    const cleanup = cardMeta.map(({ card, icon, captionLines, hoverTilt }) => {
      const onEnter = () => {
        if (icon) {
          gsapApi.to(icon, {
            y: -10,
            rotation: hoverTilt,
            scale: 1.08,
            duration: 0.32,
            ease: "back.out(2.2)",
            transformOrigin: "50% 100%",
            overwrite: "auto",
          });
        }
        if (captionLines.length) {
          gsapApi.to(captionLines, {
            y: -4,
            duration: 0.26,
            stagger: 0.03,
            ease: "power2.out",
            overwrite: "auto",
          });
        }
      };

      const onLeave = () => {
        if (icon) {
          gsapApi.to(icon, {
            y: 0,
            rotation: 0,
            scale: 1,
            duration: 0.34,
            ease: "back.out(1.65)",
            transformOrigin: "50% 100%",
            overwrite: "auto",
          });
        }
        if (captionLines.length) {
          gsapApi.to(captionLines, {
            y: 0,
            duration: 0.24,
            stagger: 0.02,
            ease: "power2.out",
            overwrite: "auto",
          });
        }
      };

      card.addEventListener("pointerenter", onEnter);
      card.addEventListener("pointerleave", onLeave);

      return () => {
        card.removeEventListener("pointerenter", onEnter);
        card.removeEventListener("pointerleave", onLeave);
      };
    });

    return () => cleanup.forEach((dispose) => dispose());
  });
}
