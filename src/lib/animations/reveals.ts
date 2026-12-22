import type gsap from "gsap";
import type { ScrollTrigger } from "gsap/ScrollTrigger";

type BlurInOptions = {
  delay?: number;
  stagger?: number;
  y?: number;
};

/** Hero / above-the-fold copy (replaces Webflow IX blur entrances). */
export function animateBlurIn(gsapApi: typeof gsap, selector: string, options: BlurInOptions = {}) {
  const targets = gsapApi.utils.toArray<HTMLElement>(selector);
  if (!targets.length) return;

  gsapApi.from(targets, {
    y: options.y ?? 22,
    opacity: 0,
    filter: "blur(10px)",
    duration: 0.82,
    stagger: options.stagger ?? 0.1,
    delay: options.delay ?? 0,
    ease: "power3.out",
    clearProps: "opacity,transform,filter",
  });
}

type BatchRevealMotion = Record<string, unknown>;

export function scrollBatchReveal(
  gsapApi: typeof gsap,
  scrollTrigger: typeof ScrollTrigger,
  selector: string,
  start: string,
  motion: BatchRevealMotion,
) {
  const nodes = gsapApi.utils.toArray<Element>(selector);
  if (!nodes.length) return;

  scrollTrigger.batch(nodes, {
    start,
    once: true,
    onEnter: (batch: Element[]) => {
      gsapApi.from(batch, {
        ...motion,
        opacity: 0,
        overwrite: "auto",
        clearProps: "opacity,transform,filter",
      });
    },
  });
}

export function scrollRevealElements(
  gsapApi: typeof gsap,
  scrollTrigger: typeof ScrollTrigger,
  selector: string,
  start: string,
  motion: BatchRevealMotion,
) {
  const nodes = gsapApi.utils.toArray<HTMLElement>(selector);
  for (const node of nodes) {
    scrollTrigger.create({
      trigger: node,
      start,
      once: true,
      onEnter: () => {
        gsapApi.from(node, {
          ...motion,
          opacity: 0,
          overwrite: "auto",
          clearProps: "opacity,transform,filter",
        });
      },
    });
  }
}

export function animateClientDirectory(gsapApi: typeof gsap, scrollTrigger: typeof ScrollTrigger) {
  scrollBatchReveal(gsapApi, scrollTrigger, ".hjmh-client-directory h2", "top 94%", {
    y: 18,
    duration: 0.6,
    ease: "power3.out",
  });

  const tiles = gsapApi.utils.toArray<HTMLElement>(".hjmh-client-directory .hjmh-client-logo");
  const media = gsapApi.matchMedia();
  media.add(
    {
      wide: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
      narrow: "(width < 768px) and (prefers-reduced-motion: no-preference)",
    },
    ({ conditions }) => {
      const columns = conditions?.wide ? 6 : 3;

      for (let start = 0; start < tiles.length; start += columns) {
        const row = tiles.slice(start, start + columns);
        const cards = row.map((tile) => tile.firstElementChild);

        gsapApi.from(cards, {
          autoAlpha: 0,
          y: -24,
          scale: 0.96,
          duration: 0.62,
          stagger: 0.065,
          ease: "power3.out",
          clearProps: "opacity,visibility,transform",
          scrollTrigger: { trigger: row[0], start: "top 84%", once: true },
        });
      }
    },
  );
}
