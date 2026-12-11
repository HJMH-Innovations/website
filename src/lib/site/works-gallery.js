import "./site-components.js";

const filters = [...document.querySelectorAll("[data-work-filter]")];
const cards = [...document.querySelectorAll("[data-work-category]")];
const heading = document.getElementById("works-gallery-title");
const defaultHeading = heading.textContent;
const filterBar = document.querySelector(".works-filter-bar");
const filterMarker = document.querySelector(".works-filter-marker");
const mobile = window.matchMedia("(max-width: 767px)");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const navbar = document.querySelector(".navbar");
const layout = document.querySelector(".works-layout");

function navbarClearance() {
  return Math.max(0, navbar?.getBoundingClientRect().bottom ?? 0) + 12;
}

function scrollToHeading(behavior) {
  const clearance = navbarClearance() + (mobile.matches ? filterBar.offsetHeight : 0) + 24;
  const top = Math.max(0, heading.getBoundingClientRect().top + window.scrollY - clearance);
  window.scrollTo({ top, behavior });
}

function applyFilter(category) {
  const active = filters.find((filter) => filter.dataset.workFilter === category) ?? filters[0];
  heading.textContent = active.dataset.workFilter === "all" ? defaultHeading : active.textContent.trim();
  for (const filter of filters) {
    filter.classList.remove("w--current");
    if (filter === active) filter.setAttribute("aria-current", "true");
    else filter.removeAttribute("aria-current");
  }

  for (const card of cards) {
    card.hidden = active.dataset.workFilter !== "all" && card.dataset.workCategory !== active.dataset.workFilter;
  }
}

for (const filter of filters) {
  filter.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    // The Webflow runtime also handles anchor clicks at the document level.
    event.stopPropagation();
    const url = new URL(window.location.href);
    url.hash = filter.dataset.workFilter === "all" ? "" : filter.dataset.workFilter;
    if (url.href !== window.location.href) history.pushState(null, "", url);
    applyFilter(filter.dataset.workFilter);
    scrollToHeading(reducedMotion.matches ? "instant" : "smooth");
  });
}

function filterFromLocation() {
  const category = window.location.hash.slice(1);
  applyFilter(category);
  if (category && filters.some((filter) => filter.dataset.workFilter === category)) {
    scrollToHeading("instant");
  }
}

window.addEventListener("hashchange", filterFromLocation);
applyFilter(window.location.hash.slice(1));
window.addEventListener("load", filterFromLocation, { once: true });

let filterObserver;

function observePinnedFilter() {
  layout.style.setProperty("--works-navbar-clearance", `${navbarClearance()}px`);
  filterObserver?.disconnect();
  filterBar.classList.remove("is-pinned");
  if (!mobile.matches) return;

  const top = parseFloat(getComputedStyle(filterBar).top);
  filterObserver = new IntersectionObserver(([entry]) => {
    filterBar.classList.toggle("is-pinned", entry.boundingClientRect.bottom <= top);
  }, { rootMargin: `-${top}px 0px 0px` });
  filterObserver.observe(filterMarker);
}

mobile.addEventListener("change", observePinnedFilter);
if (navbar) new ResizeObserver(observePinnedFilter).observe(navbar);
observePinnedFilter();
