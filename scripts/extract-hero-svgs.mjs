import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const outDir = path.join(root, "public/assets/svg");
const sources = [
  { html: "src/content/html/services.body.html", out: "services-hero.svg" },
  { html: "src/content/html/our-works.body.html", out: "works-hero.svg" },
];

fs.mkdirSync(outDir, { recursive: true });

for (const { html, out } of sources) {
  const source = fs.readFileSync(path.join(root, html), "utf8");
  const match = source.match(/<div class="hero-bg w-embed">([\s\S]*?)<\/div>/);
  if (!match) {
    console.warn(`No hero SVG in ${html}`);
    continue;
  }
  const svg = match[1].trim();
  fs.writeFileSync(path.join(outDir, out), svg);
  console.log(`Wrote ${out}`);
}