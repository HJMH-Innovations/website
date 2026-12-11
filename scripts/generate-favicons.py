"""Build square favicon/app icons from the brand logo."""

from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
LOGO = ROOT / "public/assets/images/logo.webp"
PUBLIC_ICONS = ROOT / "public/icons"
APP_DIR = ROOT / "src/app"
PUBLIC = ROOT / "public"

NAVY = (17, 36, 72, 255)
PNG_SIZES = (16, 24, 32, 48, 64, 96, 128, 180, 192, 256, 384, 512)
ICO_SIZES = [(16, 16), (24, 24), (32, 32), (48, 48), (64, 64), (128, 128), (256, 256)]


def fit_logo(logo: Image.Image, size: int, pad_ratio: float) -> Image.Image:
    canvas = Image.new("RGBA", (size, size), NAVY)
    max_w = max(1, int(size * (1 - 2 * pad_ratio)))
    max_h = max(1, int(size * (1 - 2 * pad_ratio)))
    scale = min(max_w / logo.width, max_h / logo.height)
    nw = max(1, round(logo.width * scale))
    nh = max(1, round(logo.height * scale))
    resized = logo.resize((nw, nh), Image.Resampling.LANCZOS)
    canvas.paste(resized, ((size - nw) // 2, (size - nh) // 2), resized)
    return canvas


def main() -> None:
    logo = Image.open(LOGO).convert("RGBA")
    PUBLIC_ICONS.mkdir(parents=True, exist_ok=True)

    pngs: dict[int, Image.Image] = {}
    for size in PNG_SIZES:
        pad = 0.22 if size <= 32 else 0.14
        image = fit_logo(logo, size, pad)
        pngs[size] = image
        image.save(PUBLIC_ICONS / f"icon-{size}.png", format="PNG", optimize=True)

    pngs[180].save(PUBLIC_ICONS / "apple-touch-icon.png", format="PNG", optimize=True)
    pngs[192].save(PUBLIC_ICONS / "android-chrome-192x192.png", format="PNG", optimize=True)
    pngs[512].save(PUBLIC_ICONS / "android-chrome-512x512.png", format="PNG", optimize=True)
    fit_logo(logo, 150, 0.14).save(PUBLIC_ICONS / "mstile-150x150.png", format="PNG", optimize=True)
    fit_logo(logo, 512, 0.22).save(PUBLIC_ICONS / "icon-maskable-512.png", format="PNG", optimize=True)

    pngs[256].save(APP_DIR / "favicon.ico", format="ICO", sizes=ICO_SIZES)
    (PUBLIC / "favicon.ico").write_bytes((APP_DIR / "favicon.ico").read_bytes())

    pngs[512].save(APP_DIR / "icon.png", format="PNG", optimize=True)
    pngs[180].save(APP_DIR / "apple-icon.png", format="PNG", optimize=True)

    print("Wrote icons to", PUBLIC_ICONS)


if __name__ == "__main__":
    main()
