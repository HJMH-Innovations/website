export function animateAbout(gsap, ScrollTrigger) {
  animateRibbon(gsap);
  animateFlipCards(gsap);
  animateTeamGrid(gsap);

  for (const counter of document.querySelectorAll("[data-countup]")) {
    const target = Number(counter.dataset.countup);
    if (!Number.isFinite(target)) continue;

    ScrollTrigger.create({
      trigger: counter,
      start: "top 80%",
      once: true,
      onEnter: () => {
        const progress = { value: 0 };
        counter.textContent = "0";
        gsap.to(progress, {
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

function animateTeamGrid(gsap) {
  const grid = document.querySelector(".team-section .team-grid");
  if (!grid) return;

  const [first, ...cards] = grid.querySelectorAll(".card-team");
  if (!first || !cards.length) return;

  const layout = grid.parentElement;
  const media = gsap.matchMedia();
  media.add({
    desktop: "(min-width: 992px)",
    compact: "all",
  }, ({ conditions }) => {
    const allCards = [first, ...cards];
    const showCaptionsThrough = (last) => {
      allCards.forEach((card, index) => card.classList.toggle("team-card-revealed", index <= last));
    };
    grid.classList.add("team-grid-animated");
    showCaptionsThrough(conditions.desktop ? 0 : -1);

    if (conditions.desktop) {
      grid.classList.add("team-grid-pinned");
      const centeredOffset = (count) => {
        const last = allCards[count - 1];
        const span = last.offsetLeft - first.offsetLeft + last.offsetWidth;
        return (grid.clientWidth - span) / 2;
      };
      const cardPosition = (index, count) => {
        const front = count - 1;
        const depth = Math.max(0, index - front);
        const stackOffset = depth ? allCards[front].offsetLeft - allCards[index].offsetLeft : 0;
        return {
          x: `${centeredOffset(count) + stackOffset}px`,
          y: `${-depth * 7}px`,
          angle: `${depth * (depth % 2 ? 3 : -2)}deg`,
        };
      };
      const positionVars = (count) => ({
        "--team-reveal-x": (index) => cardPosition(index, count).x,
        "--team-reveal-y": (index) => cardPosition(index, count).y,
        "--team-reveal-angle": (index) => cardPosition(index, count).angle,
      });
      const stepDuration = 1;
      const leadIn = 0.4;

      gsap.set(allCards, { zIndex: (index) => allCards.length - index });
      gsap.from(allCards, {
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: { trigger: layout, start: "top 76%", once: true },
      });

      const timeline = gsap.timeline({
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
        timeline.fromTo(allCards, positionVars(index + 1), {
          ...positionVars(index + 2),
          immediateRender: false,
        }, position);
      }
      timeline.to({}, { duration: 0.35 });

      timeline.eventCallback("onUpdate", () => {
        const step = Math.floor((timeline.time() - leadIn) / stepDuration + 0.45);
        const complete = timeline.progress() >= 1;
        showCaptionsThrough(gsap.utils.clamp(0, cards.length, step));
        grid.classList.toggle("team-grid-complete", complete);
      });
    } else {
      for (const [index, card] of allCards.entries()) {
        gsap.from(card, {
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
  });
}

function animateFlipCards(gsap) {
  const section = document.querySelector(".cards-about-section");
  if (!section) return;

  const cards = [...section.querySelectorAll(".card-component")];
  const cardGroup = section.querySelector(".master-cards");
  const media = gsap.matchMedia();

  media.add("(min-width: 768px) and (min-height: 620px)", () => {
    pinFlipSequence(gsap, cardGroup, cards);
  });

  media.add({
    compact: "(max-width: 767px), (max-height: 619px)",
    mobile: "(max-width: 767px)",
  }, ({ conditions }) => {
    const captions = [];
    for (const card of cards) {
      const timeline = gsap.timeline({
        scrollTrigger: { trigger: card, start: "top 80%", end: "top 42%", scrub: true },
      });
      timeline.to(card.querySelector(".card-wrapper"), {
        rotationY: 180,
        duration: 1,
        ease: "power2.inOut",
      });

      if (conditions.mobile) {
        const textFace = card.querySelector(".back-side");
        const caption = document.createElement("div");
        caption.className = "about-card-image-caption";
        caption.setAttribute("aria-hidden", "true");
        caption.append(...Array.from(textFace.children, (child) => child.cloneNode(true)));
        card.querySelector(".front-side").append(caption);
        captions.push(caption);
        timeline.to(caption, { opacity: 1, duration: 0.45, ease: "power1.out" }, 0.55);
      }
    }
    return () => captions.forEach((caption) => caption.remove());
  });
}

function pinFlipSequence(gsap, cardGroup, cards) {
  const timeline = gsap.timeline({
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
    const face = card.querySelector(".card-wrapper");
    const previous = cards[index - 1];
    const transition = `flip-${index}`;
    timeline.addLabel(transition, index === 0 ? 0 : "+=0.65");
    timeline.set(card, { zIndex: index + 2 }, transition);
    timeline.to(face, { rotationY: 180 }, transition);

    if (previous) {
      timeline.to(previous.querySelector(".card-wrapper"), { rotationY: 0 }, transition);
      timeline.set(previous, { clearProps: "zIndex" }, `${transition}+=0.9`);
    }
  }
  const lastFace = cards.at(-1)?.querySelector(".card-wrapper");
  if (lastFace) timeline.to(lastFace, { rotationY: 180, duration: 0.35 });
}

function animateRibbon(gsap) {
  const path = document.getElementById("curved-text");
  const source = document.querySelector('[data-curve-text-source="hero-band"]');
  const labels = source?.textContent.trim();
  if (!path || !labels) return;

  path.textContent = Array(4).fill(labels).join(" ");

  // Safari centres SVG text differently along a path.
  if (/^((?!chrome|android).)*safari/i.test(navigator.userAgent)) {
    const text = path.closest("text");
    text.setAttribute("dominant-baseline", "central");
    text.setAttribute("dy", String((Number(text.getAttribute("dy")) || 0) + 6));
  }

  gsap.to(path, {
    attr: { startOffset: "-150%" },
    duration: 18,
    repeat: -1,
    ease: "none",
  });
}
