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