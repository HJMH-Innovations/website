"use client";

import { Closing } from "@/components/site/Closing";
import type { SitePageId } from "@/content/pages";
import type { SheetPayload } from "@/types/content";
import { imageUrl } from "@/data/catalog";
import { gsap } from "gsap";
import { useEffect, useId, useRef } from "react";
import { SheetArticle } from "./SheetArticle";

type DetailSheetProps = {
  id: string;
  closeLabel: string;
  open: boolean;
  details: SheetPayload | null;
  closingPageId: SitePageId;
  onClose: () => void;
};

export function DetailSheet({ id, closeLabel, open, details, closingPageId, onClose }: DetailSheetProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const animationRef = useRef<gsap.core.Tween | gsap.core.Timeline | null>(null);
  const closingRef = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !details) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const close = () => {
      if (!dialog.open || closingRef.current) return;
      closingRef.current = true;
      animationRef.current?.kill();

      if (reducedMotion) {
        dialog.close();
        onClose();
        return;
      }

      animationRef.current = gsap.to(dialog, {
        yPercent: 100,
        duration: 0.32,
        ease: "power2.in",
        onComplete: () => {
          dialog.close();
          onClose();
        },
      });
    };

    const onCancel = (event: Event) => {
      event.preventDefault();
      close();
    };

    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (target.closest("[data-sheet-close]") || target === dialog) close();
    };

    dialog.addEventListener("cancel", onCancel);
    dialog.addEventListener("click", onClick);

    if (open && !dialog.open) {
      closingRef.current = false;
      dialog.showModal();
      dialog.scrollTop = 0;
      if (!reducedMotion) {
        gsap.set(dialog, { force3D: true, transformOrigin: "50% 100%" });
        requestAnimationFrame(() => {
          animationRef.current = gsap.fromTo(
            dialog,
            { yPercent: 100 },
            { yPercent: 0, duration: 0.52, ease: "power3.out", clearProps: "transform" },
          );
        });
      }
    }

    if (!open && dialog.open) close();

    return () => {
      dialog.removeEventListener("cancel", onCancel);
      dialog.removeEventListener("click", onClick);
    };
  }, [open, details, onClose]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClosed = () => {
      closingRef.current = false;
      dialog.style.removeProperty("transform");
    };
    dialog.addEventListener("close", onClosed);
    return () => dialog.removeEventListener("close", onClosed);
  }, []);

  if (!details) return null;

  return (
    <dialog id={id} className="service-sheet" aria-labelledby={titleId} ref={dialogRef}>
      <div className="service-sheet-toolbar">
        <button type="button" className="service-sheet-back" data-sheet-close autoFocus>
          <span aria-hidden="true">←</span> Go Back
        </button>
        <button type="button" className="service-sheet-close" data-sheet-close aria-label={closeLabel}>
          <span aria-hidden="true">×</span>
        </button>
      </div>
      <header className="service-sheet-hero">
        <div className="service-sheet-hero-copy">
          <h2 id={titleId}>{details.title}</h2>
          <p className="service-sheet-subtitle">{details.subtitle}</p>
        </div>
        <div className="service-sheet-image-frame">
          <img className="service-sheet-image" src={imageUrl(details.image)} alt="" />
        </div>
      </header>
      <section className="section body-article-section">
        <div className="master-article-body">
          <div className="service-sheet-content">
            <SheetArticle details={details} />
          </div>
        </div>
      </section>
      <div className="service-sheet-closing">
        <Closing pageId={closingPageId} inSheet description={details.contact} />
      </div>
    </dialog>
  );
}