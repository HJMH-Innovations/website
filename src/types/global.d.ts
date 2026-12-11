import type { gsap as GsapCore } from "gsap";
import type { ScrollTrigger as ScrollTriggerPlugin } from "gsap/ScrollTrigger";

declare global {
  interface Window {
    gsap?: typeof GsapCore;
    ScrollTrigger?: typeof ScrollTriggerPlugin;
  }
}

export {};