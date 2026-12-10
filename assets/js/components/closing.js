import { renderComponent } from "./render-component.js";

export function Closing(page, { inSheet = false, description } = {}) {
  const headingId = inSheet ? "service-sheet-closing-title" : "hjmh-closing-title";
  const fragment = renderComponent(`
<section class="section hjmh-closing" aria-labelledby="${headingId}">
  <div class="w-layout-blockcontainer main-container w-container">
    <div class="hjmh-closing-panel">
      <div>
        <h2 id="${headingId}">Let’s bring your next idea to print.</h2>
        <p>Tell us what you need, and we’ll help you find the right print or branding solution.</p>
      </div>
      <div class="hjmh-closing-actions">
        ${inSheet ? "" : `<a href="${page === "services" ? "#catalogue" : "services.html"}">Explore Our Services <span aria-hidden="true">→</span></a>`}
        <a class="hjmh-closing-primary" href="contact.html">Contact Us <span aria-hidden="true">→</span></a>
      </div>
    </div>
  </div>
</section>
  `, page);
  if (description) fragment.querySelector(".hjmh-closing-panel p").textContent = description;
  return fragment;
}
