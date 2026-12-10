import { Closing } from "./closing.js";
import { createImageCarousel } from "./image-carousel.js";

const imageDirectory = new URL("../../images/", import.meta.url);

export function createServiceSheet({ id = "service-sheet", closeLabel = "Close service details" } = {}) {
  const dialog = document.createElement("dialog");
  const titleId = `${id}-title`;
  dialog.id = id;
  dialog.className = "service-sheet";
  dialog.setAttribute("aria-labelledby", titleId);
  dialog.innerHTML = `
    <div class="service-sheet-toolbar">
      <button type="button" class="service-sheet-back" data-sheet-close autofocus>
        <span aria-hidden="true">←</span> Go Back
      </button>
      <button type="button" class="service-sheet-close" data-sheet-close>
        <span aria-hidden="true">×</span>
      </button>
    </div>
    <header class="service-sheet-hero">
      <div class="service-sheet-hero-copy">
        <h2 id="${titleId}"></h2>
        <p class="service-sheet-subtitle"></p>
      </div>
      <div class="service-sheet-image-frame">
        <img class="service-sheet-image" alt="" />
      </div>
    </header>
    <section class="section body-article-section">
      <div class="master-article-body">
        <div class="service-sheet-content"></div>
      </div>
    </section>
    <div class="service-sheet-closing"></div>
  `;
  document.body.append(dialog);

  dialog.querySelector(".service-sheet-close").setAttribute("aria-label", closeLabel);
  const title = dialog.querySelector("h2");
  const subtitle = dialog.querySelector(".service-sheet-subtitle");
  const image = dialog.querySelector(".service-sheet-image");
  const content = dialog.querySelector(".service-sheet-content");
  const closingSlot = dialog.querySelector(".service-sheet-closing");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let opener;
  let animation;
  let closing = false;

  function close() {
    if (!dialog.open || closing) return;
    closing = true;
    animation?.kill();

    if (reducedMotion.matches || !window.gsap) {
      dialog.close();
      return;
    }

    animation = window.gsap.to(dialog, {
      yPercent: 100,
      duration: 0.32,
      ease: "power2.in",
      onComplete: () => dialog.close(),
    });
  }

  dialog.addEventListener("click", (event) => {
    if (event.target.closest("[data-sheet-close]") || event.target === dialog) close();
  });

  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    close();
  });

  dialog.addEventListener("close", () => {
    closing = false;
    dialog.style.removeProperty("transform");
    opener?.focus({ preventScroll: true });
  });

  return {
    open(trigger, details) {
      if (dialog.open) return;
      opener = trigger;
      title.textContent = trigger.textContent.trim();
      subtitle.textContent = details.subtitle;
      image.src = new URL(details.image, imageDirectory).href;
      content.replaceChildren(renderArticle(details));
      closingSlot.replaceChildren(Closing("services", { inSheet: true, description: details.contact }));
      dialog.showModal();
      dialog.scrollTop = 0;

      if (!reducedMotion.matches && window.gsap) {
        animation = window.gsap.fromTo(dialog, { yPercent: 100 }, {
          yPercent: 0,
          duration: 0.52,
          ease: "power3.out",
          clearProps: "transform",
        });
      }
    },
  };
}

function renderArticle(details) {
  const article = document.createElement("div");
  article.className = "body-article short w-richtext";
  if (details.project) article.append(renderProjectDetails(details.project));
  article.append(textElement("p", details.overview));

  const images = (details.gallery ?? []).map(({ file, alt }) => ({
    src: new URL(file, imageDirectory).href,
    alt,
  }));
  const editorial = images[1] ?? images[0];
  if (editorial) {
    const figure = document.createElement("figure");
    figure.className = "service-sheet-editorial";
    const photo = document.createElement("img");
    photo.src = editorial.src;
    photo.alt = editorial.alt;
    photo.loading = "lazy";
    figure.append(photo);
    article.append(figure);
  }

  for (const section of details.sections) {
    article.append(textElement("h3", section.title));
    if (section.items) {
      const list = document.createElement("ul");
      list.append(...section.items.map((item) => textElement("li", item)));
      article.append(list);
    } else {
      article.append(textElement("p", section.text));
    }
  }
  if (details.preparation) {
    article.append(textElement("h3", "Planning your print"), textElement("p", details.preparation));
  }
  if (images.length) article.append(createImageCarousel(images));
  return article;
}

function renderProjectDetails({ staff, date, summary }) {
  const table = document.createElement("table");
  table.className = "work-project-details";
  table.append(textElement("caption", "Project Details"));
  const body = table.createTBody();
  const completed = textElement("time", new Intl.DateTimeFormat("en-GB", {
    day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
  }).format(new Date(date)));
  completed.dateTime = date;

  for (const [label, value] of [["Staff", staff], ["Date completed", completed], ["Work completed", summary]]) {
    const row = body.insertRow();
    const heading = textElement("th", label);
    heading.scope = "row";
    row.append(heading);
    row.insertCell().append(value);
  }
  return table;
}

function textElement(tag, text) {
  const element = document.createElement(tag);
  element.textContent = text;
  return element;
}
