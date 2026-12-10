const siteRoot = new URL("../../../", import.meta.url);
const pagePaths = {
  home: new URL("index.html", siteRoot).pathname,
  about: new URL("about.html", siteRoot).pathname,
  services: new URL("services.html", siteRoot).pathname,
  contact: new URL("contact.html", siteRoot).pathname,
  works: new URL("our-works.html", siteRoot).pathname,
};

export function renderComponent(markup, page) {
  const template = document.createElement("template");
  template.innerHTML = markup.trim();

  for (const image of template.content.querySelectorAll("img[src]")) {
    image.src = new URL(image.getAttribute("src"), siteRoot).href;
  }

  for (const link of template.content.querySelectorAll("a[href]")) {
    const href = link.getAttribute("href");
    if (href.startsWith("#")) continue;

    const destination = new URL(href, siteRoot);
    if (page === "home" && destination.pathname === pagePaths.home && destination.hash) {
      link.href = destination.hash;
    } else {
      link.href = destination.href;
    }

    if (destination.origin === siteRoot.origin &&
        destination.pathname === pagePaths[page] && !destination.hash) {
      link.setAttribute("aria-current", "page");
      if (link.matches(".w-nav-brand, .nav-link, .nav-dropdown-link")) {
        link.classList.add("w--current");
      }
    }
  }

  return template.content;
}
