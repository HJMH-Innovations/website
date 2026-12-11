import fs from "node:fs";
import path from "node:path";

const SVG_DIR = "assets/svg";

type SiteSvgProps = {
  file: string;
  className?: string;
};

/** Server-only: inlines SVG from `public/assets/svg`. */
export function SiteSvg({ file, className = "w-embed" }: SiteSvgProps) {
  const svg = fs.readFileSync(path.join(process.cwd(), "public", SVG_DIR, file), "utf8");
  return <div className={className} dangerouslySetInnerHTML={{ __html: svg }} />;
}