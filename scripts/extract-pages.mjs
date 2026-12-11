/**
 * One-time extractor: reads legacy HTML and writes self-contained fragments under src/content/html.
 * Does not ship in the Next.js app runtime.
 */
import fs from "node:fs";
import path from "node:path";

const legacyRoot = path.resolve(import.meta.dirname, "../..");
const outDir = path.resolve(import.meta.dirname, "../src/content/html");

const pages = [
  { file: "index.html", slug: "home" },
  { file: "about.html", slug: "about" },
  { file: "services.html", slug: "services" },
  { file: "contact.html", slug: "contact" },
  { file: "our-works.html", slug: "our-works" },
];

const routeMap = {
  "index.html": "/",
  "about.html": "/about",
  "services.html": "/services",
  "contact.html": "/contact",
  "our-works.html": "/our-works",
};

function extractBody(html) {
  const bodyMatch = html.match(/<body[^>]*>([\s\S]*)<\/body>/i);
  if (!bodyMatch) return "";
  let fragment = bodyMatch[1];

  fragment = fragment.replace(/<div data-site-component="navbar"><\/div>\s*/gi, "");
  fragment = fragment.replace(/<div data-site-component="footer"><\/div>\s*/gi, "");
  fragment = fragment.replace(/<div data-site-component="closing"><\/div>\s*/gi, "");

  const cutMarkers = [
    /<div class="sales-cta-master"/i,
    /<div class="ultra-bar/i,
    /<section class="ultra-bar/i,
  ];
  for (const marker of cutMarkers) {
    const idx = fragment.search(marker);
    if (idx !== -1) fragment = fragment.slice(0, idx);
  }

  fragment = fragment.replace(/\bassets\//g, "/assets/");
  for (const [file, route] of Object.entries(routeMap)) {
    const re = new RegExp(`href="${file.replace(".", "\\.")}(#[^"]*)?"`, "gi");
    fragment = fragment.replace(re, (_, hash = "") => `href="${route}${hash ?? ""}"`);
    const re2 = new RegExp(`href='${file.replace(".", "\\.")}(#[^']*)?'`, "gi");
    fragment = fragment.replace(re2, (_, hash = "") => `href='${route}${hash ?? ""}'`);
  }

  fragment = fragment.replace(/\sdata-site-page="[^"]*"/gi, "");
  return fragment.trim();
}

function extractHeadStyles(html, slug) {
  const styles = [];
  const styleRe = /<style>([\s\S]*?)<\/style>/gi;
  let match;
  while ((match = styleRe.exec(html)) !== null) {
    const block = match[1].trim();
    if (block.includes("w-mod-js") || block.includes("-webkit-font-smoothing")) continue;
    styles.push(block);
  }
  if (!styles.length) return null;
  const cssPath = path.join(outDir, `${slug}.css`);
  fs.writeFileSync(cssPath, styles.join("\n\n"));
  return `${slug}.css`;
}

fs.mkdirSync(outDir, { recursive: true });

const manifest = {};

for (const { file, slug } of pages) {
  const htmlPath = path.join(legacyRoot, file);
  const html = fs.readFileSync(htmlPath, "utf8");
  const title = html.match(/<title>([^<]*)<\/title>/i)?.[1]?.replace(/&amp;/g, "&") ?? slug;
  const description =
    html.match(/<meta name="description" content="([^"]*)"/i)?.[1]?.replace(/&amp;/g, "&") ?? "";

  const body = extractBody(html);
  fs.writeFileSync(path.join(outDir, `${slug}.body.html`), body);

  const pageCss = extractHeadStyles(html, slug);
  manifest[slug] = { title, description, bodyFile: `${slug}.body.html`, pageCss };
}

fs.writeFileSync(
  path.join(outDir, "manifest.json"),
  JSON.stringify(manifest, null, 2),
);

console.log("Extracted", Object.keys(manifest).length, "pages to", outDir);