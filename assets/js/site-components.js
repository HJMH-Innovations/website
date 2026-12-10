import { Navbar } from "./components/navbar.js";
import { Footer } from "./components/footer.js";
import { Closing } from "./components/closing.js";

const components = new Map([
  ["navbar", Navbar],
  ["footer", Footer],
  ["closing", Closing],
]);

// Module scripts run after parsing and before Webflow's DOM-ready handlers.
const page = document.body.dataset.sitePage;
for (const mount of document.querySelectorAll("[data-site-component]")) {
  const component = components.get(mount.dataset.siteComponent);
  if (component) mount.replaceWith(component(page));
}
