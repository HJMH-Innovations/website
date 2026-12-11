const SVG_DIR = "assets/svg";

type SiteSvgImgProps = {
  file: string;
  className?: string;
};

export function SiteSvgImg({ file, className }: SiteSvgImgProps) {
  return <img src={`/${SVG_DIR}/${file}`} alt="" className={className} aria-hidden decoding="async" />;
}