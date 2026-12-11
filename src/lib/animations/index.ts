import type { SitePageId } from "@/content/pages";
import type gsap from "gsap";
import type { ScrollTrigger } from "gsap/ScrollTrigger";
import { animateAbout } from "./about";
import { animateContact } from "./contact";
import { animateHome } from "./home";
import { animateServices } from "./services";
import { animateWorks } from "./works";

type PageAnimator = (gsapApi: typeof gsap, scrollTrigger: typeof ScrollTrigger) => void;

const pageAnimators: Record<SitePageId, PageAnimator> = {
  home: animateHome,
  about: animateAbout,
  services: animateServices,
  works: animateWorks,
  contact: animateContact,
};

export function runPageAnimations(pageId: SitePageId, gsapApi: typeof gsap, scrollTrigger: typeof ScrollTrigger) {
  const animate = pageAnimators[pageId];
  if (!animate) return;
  animate(gsapApi, scrollTrigger);
}