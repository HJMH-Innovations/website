import type gsap from "gsap";
import type { ScrollTrigger } from "gsap/ScrollTrigger";
import { animateBlurIn, animateClientDirectory, scrollBatchReveal } from "./reveals";

export function animateAbout(gsapApi: typeof gsap, scrollTrigger: typeof ScrollTrigger) {
  animateBlurIn(gsapApi, ".hero-about-section .headline-hero.about > *", { stagger: 0.1, y: 26 });
  animateBlurIn(gsapApi, ".hero-about-section .marquee", { delay: 0.2, y: 18 });

  scrollBatchReveal(gsapApi, scrollTrigger, ".about-description-section .master-about-description > *", "top 88%", {
    y: 24,
    duration: 0.68,
    stagger: 0.09,
    ease: "power3.out",
  });

  scrollBatchReveal(gsapApi, scrollTrigger, ".about-testimonial-section blockquote, .about-testimonial-section .testimonial-bottom-tile", "top 85%", {
    y: 22,
    duration: 0.7,
    stagger: 0.12,
    ease: "power3.out",
  });

  animateClientDirectory(gsapApi, scrollTrigger);

  animateRibbon(gsapApi);
  animateFlipCards(gsapApi);
  animateTeamGrid(gsapApi);

  for (const counter of document.querySelectorAll<HTMLElement>("[data-countup]")) {
    const target = Number(counter.dataset.countup);
    if (!Number.isFinite(target)) continue;

    scrollTrigger.create({
      trigger: counter,
      start: "top 80%",
      once: true,
      onEnter: () => {
        const progress = { value: 0 };
        counter.textContent = "0";
        gsapApi.to(progress, {
          value: target,
          duration: Number(counter.dataset.duration) || 2,
          ease: "power1.out",
          onUpdate: () => {
            counter.textContent = String(Math.round(progress.value));
          },
        });
      },
    });
  }
}

function animateTeamGrid(gsapApi: typeof gsap) {
  const grid = document.querySelector<HTMLElement>(".team-section .team-grid");
  if (!grid) return;

  const teamCards = grid.querySelectorAll<HTMLElement>(".card-team");
  const first = teamCards[0];
  const cards = [...teamCards].slice(1);
  if (!first || !cards.length) return;

  const layout = grid.parentElement;
  if (!layout) return;

  const media = gsapApi.matchMedia();
  media.add(
    {
      desktop: "(min-width: 992px)",
      compact: "all",
    },
    ({ conditions }) => {
      const allCards = [first, ...cards];
      const showCaptionsThrough = (last: number) => {
        allCards.forEach((card, index) => card.classList.toggle("team-card-revealed", index <= last));
      };
      grid.classList.add("team-grid-animated");
      showCaptionsThrough(conditions?.desktop ? 0 : -1);

      if (conditions?.desktop) {
        grid.classList.add("team-grid-pinned");
        const centeredOffset = (count: number) => {
          const last = allCards[count - 1];
          const span = last.offsetLeft - first.offsetLeft + last.offsetWidth;
          return (grid.clientWidth - span) / 2;
        };
        const cardPosition = (index: number, count: number) => {
          const front = count - 1;
          const depth = Math.max(0, index - front);
          const stackOffset = depth ? allCards[front].offsetLeft - allCards[index].offsetLeft : 0;
          return {
            x: `${centeredOffset(count) + stackOffset}px`,
            y: `${-depth * 7}px`,
            angle: `${depth * (depth % 2 ? 3 : -2)}deg`,
          };
        };
        const positionVars = (count: number) => ({
          "--team-reveal-x": (index: number) => cardPosition(index, count).x,
          "--team-reveal-y": (index: number) => cardPosition(index, count).y,
          "--team-reveal-angle": (index: number) => cardPosition(index, count).angle,
        });
        const stepDuration = 1;
        const leadIn = 0.4;

        gsapApi.set(allCards, { zIndex: (index) => allCards.length - index });
        gsapApi.from(allCards, {
          opacity: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: { trigger: layout, start: "top 76%", once: true },
        });

        const timeline = gsapApi.timeline({
          defaults: { duration: stepDuration, ease: "power2.inOut" },
          scrollTrigger: {
            trigger: layout,
            start: () => `top ${Math.min(112, window.innerHeight * 0.15)}px`,
            end: () => `+=${cards.length * Math.round(window.innerHeight * 0.4)}`,
            pin: true,
            scrub: 0.45,
            invalidateOnRefresh: true,
          },
        });

        timeline.set(allCards, { ...positionVars(1), immediateRender: true }, 0);
        for (let index = 0; index < cards.length; index += 1) {
          const position = leadIn + index * stepDuration;
          timeline.fromTo(
            allCards,
            positionVars(index + 1),
            {
              ...positionVars(index + 2),
              immediateRender: false,
            },
            position,
          );
        }
        timeline.to({}, { duration: 0.35 });

        timeline.eventCallback("onUpdate", () => {
          const step = Math.floor((timeline.time() - leadIn) / stepDuration + 0.45);
          const complete = timeline.progress() >= 1;
          showCaptionsThrough(gsapApi.utils.clamp(0, cards.length, step));
          grid.classList.toggle("team-grid-complete", complete);
        });
      } else {
        for (const [index, card] of allCards.entries()) {
          gsapApi.from(card, {
            "--team-reveal-y": index === 0 ? "0px" : "-28px",
            opacity: 0,
            duration: 0.85,
            ease: "power2.out",
            onComplete: () => {
              if (index === allCards.length - 1) {
                grid.classList.add("team-grid-complete");
              }
            },
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              once: true,
              onEnter: () => showCaptionsThrough(index),
            },
          });
        }
      }

      return () => {
        grid.classList.remove("team-grid-animated", "team-grid-complete", "team-grid-pinned");
        showCaptionsThrough(-1);
      };
    },
  );
}

function animateFlipCards(gsapApi: typeof gsap) {
  const section = document.querySelector(".cards-about-section");
  if (!section) return;

  const cards = [...section.querySelectorAll<HTMLElement>(".card-component")];
  const cardGroup = section.querySelector<HTMLElement>(".master-cards");
  const media = gsapApi.matchMedia();

  media.add("(min-width: 768px) and (min-height: 620px)", () => {
    if (cardGroup) pinFlipSequence(gsapApi, cardGroup, cards);
  });

  media.add(
    {
      compact: "(max-width: 767px), (max-height: 619px)",
      mobile: "(max-width: 767px)",
    },
    ({ conditions }) => {
      const captions: HTMLElement[] = [];
      for (const card of cards) {
        const wrapper = card.querySelector<HTMLElement>(".card-wrapper");
        if (!wrapper) continue;
        gsapApi.to(wrapper, {
          rotationY: 180,
          ease: "power2.inOut",
          scrollTrigger: { trigger: card, start: "top 80%", end: "top 42%", scrub: true },
        });

        if (conditions?.mobile) {
          const textFace = card.querySelector<HTMLElement>(".back-side");
          const front = card.querySelector<HTMLElement>(".front-side");
          if (!textFace || !front) continue;
          const caption = document.createElement("div");
          caption.className = "about-card-image-caption";
          caption.setAttribute("aria-hidden", "true");
          caption.append(...Array.from(textFace.children, (child) => child.cloneNode(true)));
          front.append(caption);
          captions.push(caption);
        }
      }
      return () => captions.forEach((caption) => caption.remove());
    },
  );
}

function pinFlipSequence(gsapApi: typeof gsap, cardGroup: HTMLElement, cards: HTMLElement[]) {
  const timeline = gsapApi.timeline({
    defaults: { duration: 0.9, ease: "power2.inOut" },
    scrollTrigger: {
      trigger: cardGroup,
      start: "center center",
      end: () => `+=${Math.round(window.innerHeight * 0.6 * cards.length)}`,
      pin: true,
      scrub: true,
    },
  });

  for (const [index, card] of cards.entries()) {
    const face = card.querySelector<HTMLElement>(".card-wrapper");
    const previous = cards[index - 1];
    const transition = `flip-${index}`;
    timeline.addLabel(transition, index === 0 ? 0 : "+=0.65");
    timeline.set(card, { zIndex: index + 2 }, transition);
    if (face) timeline.to(face, { rotationY: 180 }, transition);

    if (previous) {
      const previousFace = previous.querySelector<HTMLElement>(".card-wrapper");
      if (previousFace) timeline.to(previousFace, { rotationY: 0 }, transition);
      timeline.set(previous, { clearProps: "zIndex" }, `${transition}+=0.9`);
    }
  }
  const lastFace = cards.at(-1)?.querySelector<HTMLElement>(".card-wrapper");
  if (lastFace) timeline.to(lastFace, { rotationY: 180, duration: 0.35 });
}

function animateRibbon(gsapApi: typeof gsap) {
  const path =
    document.getElementById("curved-text") ??
    document.querySelector<SVGTextPathElement>(".stats-track textPath");
  const source = document.querySelector('[data-curve-text-source="hero-band"]');
  const labels = source?.textContent?.trim();
  if (!path || !labels) return;

  path.textContent = Array(4).fill(labels).join(" ");

  if (/^((?!chrome|android).)*safari/i.test(navigator.userAgent)) {
    const text = path.closest("text");
    if (text) {
      text.setAttribute("dominant-baseline", "central");
      text.setAttribute("dy", String((Number(text.getAttribute("dy")) || 0) + 6));
    }
  }

  gsapApi.to(path, {
    attr: { startOffset: "-150%" },
    duration: 18,
    repeat: -1,
    ease: "none",
  });
}
