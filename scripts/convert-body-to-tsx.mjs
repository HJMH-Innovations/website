import fs from "node:fs";
import path from "node:path";
import HTMLtoJSX from "htmltojsx";

const root = path.resolve(import.meta.dirname, "..");
const converter = new HTMLtoJSX({ createClass: false });

const pages = [
  { file: "home.body.html", exportName: "HomePageContent" },
  { file: "about.body.html", exportName: "AboutPageContent" },
];

function cleanHtml(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/\sstyle="opacity:0[^"]*"/gi, "")
    .replace(/\sdata-w-id="[^"]*"/gi, "")
    .replace(/\sp-scroll=""/gi, "")
    .replace(/\s(button-bg|autoplay|muted|playsinline|loop|controls)=""(\s|>)/gi, " $1$2")
    .replace(/^\s*<main>\s*/i, "")
    .replace(/\s*<\/main>\s*$/i, "");
}

function fixJsx(jsx) {
  let out = jsx;
  out = out.replace(/\bclass=/g, "className=");
  out = out.replace(/\bfor=/g, "htmlFor=");
  out = out.replace(/\btabindex=/g, "tabIndex=");
  out = out.replace(/\breadonly=/g, "readOnly=");
  out = out.replace(/\bautofocus=/g, "autoFocus=");
  out = out.replace(/\bstroke-width=/g, "strokeWidth=");
  out = out.replace(/\bstroke-linecap=/g, "strokeLinecap=");
  out = out.replace(/\bstroke-linejoin=/g, "strokeLinejoin=");
  out = out.replace(/\bfill-rule=/g, "fillRule=");
  out = out.replace(/\bclip-rule=/g, "clipRule=");
  out = out.replace(/\bdominant-baseline=/g, "dominantBaseline=");
  out = out.replace(/\bxml:space=/g, "xmlSpace=");
  out = out.replace(/\bviewbox=/gi, "viewBox=");
  out = out.replace(/<br>/g, "<br />");
  out = out.replace(/\sxmlns:xlink=/g, " xmlnsXlink=");
  out = out.replace(/\sclip-path=/g, " clipPath=");
  out = out.replace(/\spreserveaspectratio=/gi, " preserveAspectRatio=");
  out = out.replace(/\sstop-color=/g, " stopColor=");
  out = out.replace(/\sstop-opacity=/g, " stopOpacity=");
  out = out.replace(/\bfill-opacity=/g, "fillOpacity=");
  out = out.replace(/\bstddeviation=/gi, "stdDeviation=");
  out = out.replace(/\bflood-opacity=/g, "floodOpacity=");
  out = out.replace(/\bcolor-interpolation-filters=/g, "colorInterpolationFilters=");
  out = out.replace(/\benable-background=/g, "enableBackground=");
  out = out.replace(/<!--[\s\S]*?-->/g, "");
  out = out.replace(/\shidden(\s|>|$)/g, " hidden={true}$1");
  out = out.replace(/\sdatetime=/g, " dateTime=");

  const linkPattern = /<a\s+([^>]*?)href="(\/[^"#][^"]*)"/g;
  out = out.replace(linkPattern, '<Link $1href="$2"');

  const parts = out.split(/(<(?:Link|a)\b[\s\S]*?<\/(?:Link|a)>)/g);
  out = parts
    .map((part) => {
      if (part.startsWith("<Link")) return part.replace(/<\/a>/g, "</Link>");
      return part;
    })
    .join("");

  return out;
}

for (const { file, exportName } of pages) {
  const htmlPath = path.join(root, "src/content/html", file);
  const html = cleanHtml(fs.readFileSync(htmlPath, "utf8"));
  const jsxBody = fixJsx(converter.convert(html));
  const needsLink = jsxBody.includes("<Link");

  const contents = `${needsLink ? 'import Link from "next/link";\n\n' : ""}export function ${exportName}() {
  return (
    <>
${jsxBody
  .split("\n")
  .map((line) => `      ${line}`)
  .join("\n")}
    </>
  );
}
`;

  const outPath = path.join(root, "src/components/pages", `${exportName}.tsx`);
  fs.writeFileSync(outPath, contents);
  console.log(`Wrote ${path.relative(root, outPath)}`);
}