import { createServiceSheet } from "./components/service-sheet.js";
import { serviceGalleries } from "./content/service-gallery.js";
import digitalPrinting from "./content/services/digital-printing.js";
import largeFormatPrinting from "./content/services/large-format-printing.js";
import corporateStationery from "./content/services/corporate-stationery.js";
import signage from "./content/services/signage.js";
import brandedMerchandise from "./content/services/branded-merchandise.js";
import promotionalMaterials from "./content/services/promotional-materials.js";

const services = new Map([
  ["digital-printing", digitalPrinting],
  ["large-format-printing", largeFormatPrinting],
  ["corporate-stationery", corporateStationery],
  ["signage", signage],
  ["branded-merchandise", brandedMerchandise],
  ["promotional-materials", promotionalMaterials],
]);

const catalogue = document.getElementById("catalogue");
const sheet = createServiceSheet();
const footerServices = 'nav[aria-labelledby="hjmh-footer-services"]';

function openService(slug, trigger) {
  const details = services.get(slug);
  if (!details) return;
  sheet.open(trigger, { ...details, gallery: serviceGalleries[slug] });
}

catalogue.addEventListener("click", (event) => {
  const trigger = event.target.closest("[data-service-details]");
  if (!trigger) return;
  openService(trigger.dataset.serviceDetails, trigger);
});

document.addEventListener("click", (event) => {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
      event.shiftKey || event.altKey) return;

  const link = event.target.closest(`${footerServices} a[href]`);
  const slug = link?.hash.slice(1);
  if (!services.has(slug)) return;

  event.preventDefault();
  openService(slug, link);
});

function openLinkedService() {
  const slug = window.location.hash.slice(1);
  if (!services.has(slug)) return;

  const trigger = catalogue.querySelector(`[data-service-details="${slug}"]`);
  if (trigger) openService(slug, trigger);
}

window.addEventListener("hashchange", openLinkedService);
openLinkedService();
