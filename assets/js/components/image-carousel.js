export function createImageCarousel(images, title = "Image Gallery") {
  const gallery = document.createElement("section");
  gallery.className = "image-carousel";
  gallery.setAttribute("aria-label", title);
  gallery.innerHTML = `
    <div class="image-carousel-heading"><h3></h3><span class="image-carousel-count" aria-live="polite"></span></div>
    <div class="image-carousel-stage">
      <button type="button" class="image-carousel-expand" aria-label="Open enlarged image preview">
        <img alt="" /><span>View image ↗</span>
      </button>
      <button type="button" class="image-carousel-prev" aria-label="Previous image">‹</button>
      <button type="button" class="image-carousel-next" aria-label="Next image">›</button>
    </div>
    <div class="image-carousel-progress" aria-hidden="true"></div>
    <div class="image-carousel-thumbnails" aria-label="Gallery thumbnails"></div>
    <dialog class="image-carousel-preview" aria-label="Enlarged image gallery">
      <button type="button" class="image-carousel-close" aria-label="Close image preview" autofocus>×</button>
      <div class="image-carousel-stage">
        <img alt="" />
        <button type="button" class="image-carousel-prev" aria-label="Previous image">‹</button>
        <button type="button" class="image-carousel-next" aria-label="Next image">›</button>
      </div>
      <span class="image-carousel-count" aria-live="polite"></span>
      <div class="image-carousel-thumbnails" aria-label="Preview thumbnails"></div>
    </dialog>
  `;

  gallery.querySelector("h3").textContent = title;
  const preview = gallery.querySelector("dialog");
  const expand = gallery.querySelector(".image-carousel-expand");
  const mainImage = expand.querySelector("img");
  const previewImage = preview.querySelector(".image-carousel-stage img");
  const progress = gallery.querySelector(".image-carousel-progress");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const counters = gallery.querySelectorAll(".image-carousel-count");
  const thumbnails = [...gallery.querySelectorAll(".image-carousel-thumbnails")].map((strip) =>
    images.map(({ src, alt }, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.setAttribute("aria-label", `Show image ${index + 1}: ${alt}`);
      const thumb = document.createElement("img");
      thumb.src = src;
      thumb.alt = "";
      thumb.loading = "lazy";
      button.append(thumb);
      button.addEventListener("click", () => select(index));
      strip.append(button);
      return button;
    })
  );
  let current = 0;
  let previewEntrance;

  function select(index) {
    current = (index + images.length) % images.length;
    const { src, alt } = images[current];
    mainImage.src = src;
    mainImage.alt = alt;
    if (preview.open) {
      previewImage.src = src;
      previewImage.alt = alt;
    }

    const count = `${String(current + 1).padStart(2, "0")} / ${String(images.length).padStart(2, "0")}`;
    for (const counter of counters) counter.textContent = count;
    for (const buttons of thumbnails) {
      buttons.forEach((button, index) => {
        if (index === current) button.setAttribute("aria-current", "true");
        else button.removeAttribute("aria-current");
      });
    }
    progress.style.setProperty("--gallery-progress", `${(current + 1) / images.length * 100}%`);
  }

  for (const button of gallery.querySelectorAll(".image-carousel-prev")) {
    button.hidden = images.length < 2;
    button.addEventListener("click", () => select(current - 1));
  }
  for (const button of gallery.querySelectorAll(".image-carousel-next")) {
    button.hidden = images.length < 2;
    button.addEventListener("click", () => select(current + 1));
  }
  gallery.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    select(current + (event.key === "ArrowLeft" ? -1 : 1));
  });
  expand.addEventListener("click", () => {
    preview.showModal();
    select(current);
    if (!reducedMotion.matches && window.gsap) {
      previewEntrance = window.gsap.timeline()
        .from(preview, { opacity: 0, duration: 0.28, ease: "power2.out", clearProps: "opacity" })
        .from(previewImage, { scale: 0.965, duration: 0.42, ease: "power3.out", clearProps: "transform" }, 0);
    }
  });
  preview.querySelector(".image-carousel-close").addEventListener("click", () => preview.close());
  preview.addEventListener("close", () => {
    previewEntrance?.kill();
    preview.style.removeProperty("opacity");
    previewImage.style.removeProperty("transform");
    expand.focus({ preventScroll: true });
  });

  if (images.length) select(0);
  return gallery;
}
