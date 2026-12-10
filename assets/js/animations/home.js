export function animateHome(gsap, ScrollTrigger) {
  reveal(".hjmh-service-card", "top 92%", {
    y: 28,
    duration: 0.65,
    stagger: 0.11,
    ease: "power2.out",
  });

  reveal(".hjmh-audiences .card-contact", "top 88%", {
    y: -48,
    rotation: (index) => index % 2 === 0 ? -4 : 4,
    duration: 0.7,
    stagger: 0.1,
    ease: "back.out(1.2)",
  });

  function reveal(selector, start, motion) {
    const cards = document.querySelectorAll(selector);
    if (!cards.length) return;

    ScrollTrigger.batch(cards, {
      start,
      once: true,
      onEnter: (batch) => gsap.from(batch, {
        ...motion,
        opacity: 0,
        clearProps: "opacity,transform",
      }),
    });
  }
}
