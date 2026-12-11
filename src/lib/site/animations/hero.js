export function animateHero(gsap, selector) {
  if (window.location.hash) return;

  gsap.from(selector, {
    y: 32,
    opacity: 0,
    duration: 0.72,
    stagger: 0.11,
    ease: "power3.out",
    clearProps: "opacity,transform",
  });
}
