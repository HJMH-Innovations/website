export function animateContact(gsap) {
  gsap.timeline({ defaults: { clearProps: "opacity,transform" } })
    .from(".contact-intro > *", {
      x: -26,
      opacity: 0,
      duration: 0.65,
      stagger: 0.11,
      ease: "power3.out",
    })
    .from(".contact-address-card", {
      y: 32,
      scale: 0.97,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
    }, "<0.18")
    .from(".contact-address-card > *", {
      y: 10,
      opacity: 0,
      duration: 0.4,
      stagger: 0.08,
      ease: "power2.out",
    }, "<0.26");
}
