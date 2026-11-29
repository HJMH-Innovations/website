#!/usr/bin/env node
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))

const COMPANY = "HJMH Innovations Limited"
const SHORT = "HJMH Innovations"
const TAGLINE = "From idea to impression."
const BASE_DESC =
  "High-quality, reliable, and innovative print solutions for individuals, SMEs, corporate organisations, government agencies, and large-scale clients. Printing · Production · Branding."

function esc(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
}

const META = {
  "index.html": {
    title: `${COMPANY} — ${TAGLINE}`,
    description: `${TAGLINE} ${BASE_DESC}`,
  },
  "about-us.html": {
    title: `About Us | ${COMPANY}`,
    description:
      "Our mission is to support businesses of every scale in meeting their printing demands with services that consistently exceed expectations. Vision: a leading printing conglomerate serving clients across Nigeria and beyond.",
  },
  "services.html": {
    title: `Print Services | ${COMPANY}`,
    description:
      "Everything your brand needs in print: digital printing, large-format banners, corporate stationery, signage, branded merchandise, and promotional materials.",
  },
  "services__web-development.html": {
    title: `Digital Printing | ${COMPANY}`,
    description:
      "Sharp, fast, dependable digital prints for any quantity—from a single copy to bulk runs. Quality you can see, reliability you can trust.",
  },
  "work.html": {
    title: `Our Work | ${COMPANY}`,
    description:
      "See how HJMH Innovations brings brands to life through print—corporate stationery, signage, merchandise, and large-format projects across Nigeria.",
  },
  "works__zenith-brand-refresh.html": {
    title: `Brand Refresh Portfolio | ${COMPANY}`,
    description:
      "A showcase of branding and print production: cohesive identity refresh with premium materials and consistent quality from HJMH Innovations.",
  },
  "blog.html": {
    title: `Insights & News | ${COMPANY}`,
    description:
      "Tips and stories on printing, branding, and production—from ideas to finished materials that build visibility and growth for your brand.",
  },
  "blog__how-ai-is-redefining-the-next-generation-of-user-interfaces.html": {
    title: `Innovation in Print & Branding | ${COMPANY}`,
    description:
      "How modern production and finishing help brands stand out. Quality, reliability, and innovative print solutions from HJMH Innovations Limited, Abuja.",
  },
  "blog-categoties__development.html": {
    title: `Print & Production Insights | ${COMPANY}`,
    description:
      "Industry perspectives on print quality, branding, and delivery for SMEs, corporates, and government clients across Nigeria.",
  },
  "contact.html": {
    title: `Contact | ${COMPANY}`,
    description:
      "Get a quote or ask about your next print job. Suite B1, SHM Complex, Mabushi, Abuja. Email hjmhinnovations.com—printing, production, and branding.",
  },
  "pricing.html": {
    title: `Pricing | ${COMPANY}`,
    description:
      "Clear options for digital printing, large-format, stationery, signage, merchandise, and promotional materials—scaled for individuals to large organisations.",
  },
  "member.html": {
    title: `Our Team | ${COMPANY}`,
    description:
      "Meet the people behind HJMH Innovations—dedicated to quality print, dependable delivery, and innovative solutions for every client.",
  },
  "privacy-policy.html": {
    title: `Privacy Policy | ${COMPANY}`,
    description:
      "How ${SHORT} collects, uses, and protects your information when you use our website and print services.",
  },
  "terms-of-service.html": {
    title: `Terms of Service | ${COMPANY}`,
    description:
      `Terms and conditions for using ${SHORT} services, website, and print production agreements.`,
  },
  "utility-pages__style-guide.html": {
    title: `Style Guide | ${COMPANY}`,
    description: `Brand and layout reference for the ${SHORT} website.`,
  },
}

function replaceMeta(html, { title, description }) {
  const t = esc(title)
  const d = esc(description)

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${t}</title>`)

  const metaTargets = [
    { attr: "name", key: "description", value: d },
    { attr: "property", key: "og:title", value: t },
    { attr: "property", key: "og:description", value: d },
    { attr: "name", key: "twitter:title", value: t },
    { attr: "name", key: "twitter:description", value: d },
  ]
  for (const { attr, key, value } of metaTargets) {
    html = html.replace(
      new RegExp(
        `<meta\\s+content="[^"]*"\\s+${attr}="${key}"\\s*\\/?>`,
        "gi",
      ),
      `<meta content="${value}" ${attr}="${key}" />`,
    )
    html = html.replace(
      new RegExp(
        `<meta\\s+${attr}="${key}"\\s+content="[^"]*"\\s*\\/?>`,
        "gi",
      ),
      `<meta ${attr}="${key}" content="${value}" />`,
    )
  }

  html = html.replace(
    /<meta\s+content="Webflow"\s+name="generator"\s*\/?>/gi,
    `<meta content="${esc(SHORT)}" name="generator" />`,
  )
  html = html.replace(
    /<meta\s+name="generator"\s+content="Webflow"\s*\/?>/gi,
    `<meta name="generator" content="${esc(SHORT)}" />`,
  )

  return html
}

let count = 0
for (const file of fs.readdirSync(root)) {
  if (!file.endsWith(".html")) continue
  const spec = META[file]
  if (!spec) {
    console.warn("No meta spec for", file)
    continue
  }
  const filePath = path.join(root, file)
  const next = replaceMeta(fs.readFileSync(filePath, "utf8"), spec)
  fs.writeFileSync(filePath, next)
  count++
  console.log("Updated", file)
}
console.log("Done:", count, "pages")