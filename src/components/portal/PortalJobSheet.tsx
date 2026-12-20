"use client";

import { JobDetailContent } from "@/components/portal/JobDetailContent";
import { JobProgressBar } from "@/components/portal/JobProgressBar";
import { StatusPill } from "@/components/portal/PortalChrome";
import { PortalRefreshButton, PortalRefreshToast, type RefreshNotice } from "@/components/portal/PortalHeader";
import type { PortalJobView } from "@/lib/portal-view";
import { gsap } from "gsap";
import { useEffect, useId, useRef } from "react";

type PortalJobSheetProps = {
  open: boolean;
  accountName: string;
  job: PortalJobView | null;
  onClose: () => void;
  onRefresh: () => void;
  refreshing: boolean;
  refreshNotice: RefreshNotice;
};

export function PortalJobSheet({ open, accountName, job, onClose, onRefresh, refreshing, refreshNotice }: PortalJobSheetProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const toolbarRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const animationRef = useRef<gsap.core.Tween | gsap.core.Timeline | null>(null);
  const closingRef = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !job) return;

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
      toolbarRef.current?.removeAttribute("data-past-hero");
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
  }, [open, job, onClose]);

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

  if (!job) return null;

  return (
    <dialog
      id="portal-job-sheet"
      className="service-sheet portal-job-sheet"
      aria-labelledby={titleId}
      ref={dialogRef}
      onScroll={() => {
        const toolbar = toolbarRef.current;
        const hero = heroRef.current;
        if (!toolbar || !hero) return;
        toolbar.toggleAttribute(
          "data-past-hero",
          hero.getBoundingClientRect().bottom <= toolbar.getBoundingClientRect().bottom + 8,
        );
      }}
    >
      <div className="service-sheet-toolbar portal-job-sheet-toolbar" ref={toolbarRef}>
        <button type="button" className="service-sheet-back" data-sheet-close autoFocus>
          <span aria-hidden="true">←</span> All jobs
        </button>
        <div className="portal-header-actions">
          <PortalRefreshButton onRefresh={onRefresh} pending={refreshing} />
          <button type="button" className="service-sheet-close" data-sheet-close aria-label="Close job details">
            <span aria-hidden="true">×</span>
          </button>
        </div>
        <PortalRefreshToast notice={refreshNotice} />
      </div>
      <div className="portal-job-sheet-hero" ref={heroRef}>
        <div className="portal-job-sheet-hero-bg" aria-hidden="true">
          <img
            className="portal-job-sheet-pattern"
            src="/assets/images/portal-job-sheet-pattern.png"
            alt=""
          />
        </div>
        <header className="portal-job-sheet-head">
          <p className="portal-eyebrow">{accountName}</p>
          <h1 id={titleId}>{job.title}</h1>
          <StatusPill status={job.status} />
          <p className="portal-ref">
            <span>Reference</span> {job.reference}
          </p>
          <JobProgressBar status={job.status} />
        </header>
      </div>
      <JobDetailContent job={job} />
    </dialog>
  );
}
