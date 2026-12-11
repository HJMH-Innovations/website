"use client";

import { gsap } from "gsap";
import { useCallback, useId, useRef, useState } from "react";

export type CarouselImage = {
  src: string;
  alt: string;
};

type ImageCarouselProps = {
  images: CarouselImage[];
  title?: string;
};

export function ImageCarousel({ images, title = "Image Gallery" }: ImageCarouselProps) {
  const headingId = useId();
  const [current, setCurrent] = useState(0);
  const previewRef = useRef<HTMLDialogElement>(null);
  const previewImageRef = useRef<HTMLImageElement>(null);
  const expandRef = useRef<HTMLButtonElement>(null);

  const select = useCallback(
    (index: number) => {
      if (!images.length) return;
      setCurrent((index + images.length) % images.length);
    },
    [images.length],
  );

  const index = images.length ? current % images.length : 0;
  const active = images[index];
  const countLabel = images.length
    ? `${String(index + 1).padStart(2, "0")} / ${String(images.length).padStart(2, "0")}`
    : "";

  const openPreview = () => {
    const preview = previewRef.current;
    if (!preview || !images.length) return;
    preview.showModal();
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reducedMotion) {
      const previewImage = previewImageRef.current;
      gsap
        .timeline()
        .from(preview, { opacity: 0, duration: 0.28, ease: "power2.out", clearProps: "opacity" })
        .from(
          previewImage,
          { scale: 0.965, duration: 0.42, ease: "power3.out", clearProps: "transform" },
          0,
        );
    }
  };

  const closePreview = () => {
    previewRef.current?.close();
    expandRef.current?.focus({ preventScroll: true });
  };

  return (
    <section className="image-carousel" aria-labelledby={headingId}>
      <div className="image-carousel-heading">
        <h3 id={headingId}>{title}</h3>
        <span className="image-carousel-count" aria-live="polite">
          {countLabel}
        </span>
      </div>
      <div
        className="image-carousel-stage"
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            select(index - 1);
          }
          if (event.key === "ArrowRight") {
            event.preventDefault();
            select(index + 1);
          }
        }}
      >
        <button type="button" className="image-carousel-expand" onClick={openPreview} ref={expandRef}>
          <img src={active?.src} alt={active?.alt ?? ""} />
          <span>View image ↗</span>
        </button>
        {images.length > 1 ? (
          <>
            <button type="button" className="image-carousel-prev" aria-label="Previous image" onClick={() => select(index - 1)}>
              ‹
            </button>
            <button type="button" className="image-carousel-next" aria-label="Next image" onClick={() => select(index + 1)}>
              ›
            </button>
          </>
        ) : null}
      </div>
      <div
        className="image-carousel-progress"
        aria-hidden="true"
        style={{ ["--gallery-progress" as string]: images.length ? `${((index + 1) / images.length) * 100}%` : "0%" }}
      />
      <ThumbnailStrip images={images} current={index} onSelect={select} />
      <dialog
        className="image-carousel-preview"
        aria-label="Enlarged image gallery"
        ref={previewRef}
        onClose={() => {
          previewRef.current?.style.removeProperty("opacity");
          previewImageRef.current?.style.removeProperty("transform");
        }}
      >
        <button type="button" className="image-carousel-close" aria-label="Close image preview" onClick={closePreview} autoFocus>
          ×
        </button>
        <div className="image-carousel-stage">
          <img ref={previewImageRef} src={active?.src} alt={active?.alt ?? ""} />
          {images.length > 1 ? (
            <>
              <button type="button" className="image-carousel-prev" aria-label="Previous image" onClick={() => select(index - 1)}>
                ‹
              </button>
              <button type="button" className="image-carousel-next" aria-label="Next image" onClick={() => select(index + 1)}>
                ›
              </button>
            </>
          ) : null}
        </div>
        <span className="image-carousel-count" aria-live="polite">
          {countLabel}
        </span>
        <ThumbnailStrip images={images} current={index} onSelect={select} />
      </dialog>
    </section>
  );
}

function ThumbnailStrip({
  images,
  current,
  onSelect,
}: {
  images: CarouselImage[];
  current: number;
  onSelect: (index: number) => void;
}) {
  return (
    <div className="image-carousel-thumbnails" aria-label="Gallery thumbnails">
      {images.map(({ src, alt }, index) => (
        <button
          key={src}
          type="button"
          aria-label={`Show image ${index + 1}: ${alt}`}
          aria-current={index === current ? "true" : undefined}
          onClick={() => onSelect(index)}
        >
          <img src={src} alt="" loading="lazy" />
        </button>
      ))}
    </div>
  );
}