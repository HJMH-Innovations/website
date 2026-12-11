"""One-off helper: pull large inline SVG blocks out of AboutPageContent.tsx."""

import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
TSX = ROOT / "src/components/pages/AboutPageContent.tsx"
OUT = ROOT / "public/assets/svg"

MARKERS = [
    ("about-hero-bg.svg", r'className="hero-bg about w-embed"><svg'),
    ("about-stats-track.svg", r'className="stats-track w-embed"><svg'),
    ("about-testimonial-bg.svg", r'className="testimonial-bg w-embed"><svg'),
    ("star-rating.svg", r'className="star w-embed"><svg'),
]

def main() -> None:
    text = TSX.read_text(encoding="utf-8")
    OUT.mkdir(parents=True, exist_ok=True)

    for filename, marker in MARKERS:
        start = text.find(marker)
        if start < 0:
            raise SystemExit(f"Marker not found: {marker}")
        svg_start = text.find("<svg", start)
        svg_end = text.find("</svg>", svg_start)
        if svg_end < 0:
            raise SystemExit(f"No closing svg for {filename}")
        svg = text[svg_start : svg_end + len("</svg>")]
        svg = re.sub(r"\{/\*.*?\*/\}", "", svg, flags=re.DOTALL)
        svg = svg.replace("strokeWidth={", "stroke-width=\"").replace("fontSize={", "font-size=\"")
        svg = re.sub(r"strokeWidth=\{(\d+)\}", r'stroke-width="\1"', svg)
        svg = re.sub(r"fontSize=\{(\d+)\}", r'font-size="\1"', svg)
        svg = re.sub(r"fontWeight=\{(\d+)\}", r'font-weight="\1"', svg)
        svg = re.sub(r"letterSpacing=", "letter-spacing=", svg)
        svg = re.sub(r"dominantBaseline=", "dominant-baseline=", svg)
        svg = re.sub(r"textAnchor=", "text-anchor=", svg)
        svg = re.sub(r"startOffset=", "start-offset=", svg)
        svg = re.sub(r"<textPath id=", '<textPath id=', svg)
        (OUT / filename).write_text(svg.strip() + "\n", encoding="utf-8")
        print("Wrote", filename)


if __name__ == "__main__":
    main()