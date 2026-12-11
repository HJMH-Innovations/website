import { animateHome } from "./animations/home.js";
import { animateAbout } from "./animations/about.js";
import { animateServices } from "./animations/services.js";
import { animateWorks } from "./animations/works.js";
import { animateContact } from "./animations/contact.js";

const pages = new Map([
  ["home", animateHome],
  ["about", animateAbout],
  ["services", animateServices],
  ["works", animateWorks],
  ["contact", animateContact],
]);

const animate = pages.get(document.body.dataset.sitePage);
const { gsap, ScrollTrigger } = window;

if (animate && gsap && ScrollTrigger && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  gsap.registerPlugin(ScrollTrigger);
  animate(gsap, ScrollTrigger);
}
