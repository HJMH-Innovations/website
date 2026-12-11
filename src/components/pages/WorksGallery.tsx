"use client";

import { useWorkDetailSheet } from "@/components/sheets/WorkDetailSheet";
import { imageUrl, workItems } from "@/data/catalog";
import type { ServiceCategoryId } from "@/types/content";
import { useCallback, useEffect, useRef, useState } from "react";

const filters: { id: ServiceCategoryId | "all"; label: string; href: string }[] = [
  { id: "all", label: "All categories", href: "#works-gallery" },
  { id: "digital-printing", label: "Digital Printing", href: "#digital-printing" },
  { id: "large-format-printing", label: "Large-Format Printing", href: "#large-format-printing" },
  { id: "corporate-stationery", label: "Corporate Stationery", href: "#corporate-stationery" },
  { id: "signage", label: "Signage", href: "#signage" },
  { id: "branded-merchandise", label: "Branded Merchandise", href: "#branded-merchandise" },
  { id: "promotional-materials", label: "Promotional Materials", href: "#promotional-materials" },
];

const defaultHeading = "Print and branding examples";

export function WorksGallery() {
  const [activeFilter, setActiveFilter] = useState<ServiceCategoryId | "all">("all");
  const [heading, setHeading] = useState(defaultHeading);
  const { openWork } = useWorkDetailSheet();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const filterBarRef = useRef<HTMLDivElement>(null);
  const markerRef = useRef<HTMLSpanElement>(null);

  const applyFilter = useCallback((category: ServiceCategoryId | "all") => {
    const active = filters.find((filter) => filter.id === category) ?? filters[0];
    setActiveFilter(active.id);
    setHeading(active.id === "all" ? defaultHeading : active.label);
  }, []);

  const scrollToHeading = useCallback((behavior: ScrollBehavior) => {
    const headingEl = headingRef.current;
    const filterBar = filterBarRef.current;
    const navbar = document.querySelector(".navbar");
    if (!headingEl) return;
    const mobile = window.matchMedia("(max-width: 767px)").matches;
    const clearance = Math.max(0, navbar?.getBoundingClientRect().bottom ?? 0) + 12;
    const top = Math.max(0, headingEl.getBoundingClientRect().top + window.scrollY - clearance - (mobile && filterBar ? filterBar.offsetHeight : 0) - 24);
    window.scrollTo({ top, behavior });
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const category = window.location.hash.slice(1) as ServiceCategoryId;
      if (category && filters.some((filter) => filter.id === category)) {
        applyFilter(category);
        scrollToHeading("instant");
      } else {
        applyFilter("all");
      }
    };
    window.addEventListener("hashchange", onHashChange);
    onHashChange();
    return () => window.removeEventListener("hashchange", onHashChange);
  }, [applyFilter, scrollToHeading]);

  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 767px)");
    const navbar = document.querySelector(".navbar");
    const layout = document.querySelector<HTMLElement>(".works-layout");
    const filterBar = filterBarRef.current;
    const marker = markerRef.current;
    if (!layout || !filterBar || !marker) return;

    const observePinnedFilter = () => {
      layout.style.setProperty("--works-navbar-clearance", `${Math.max(0, navbar?.getBoundingClientRect().bottom ?? 0)}px`);
      filterBar.classList.remove("is-pinned");
      if (!mobile.matches) return;
      const top = parseFloat(getComputedStyle(filterBar).top);
      const observer = new IntersectionObserver(([entry]) => {
        filterBar.classList.toggle("is-pinned", entry.boundingClientRect.bottom <= top);
      }, { rootMargin: `-${top}px 0px 0px` });
      observer.observe(marker);
      return observer;
    };

    let observer = observePinnedFilter();
    const onMobileChange = () => {
      observer?.disconnect();
      observer = observePinnedFilter();
    };
    mobile.addEventListener("change", onMobileChange);
    const resizeObserver = navbar ? new ResizeObserver(onMobileChange) : null;
    resizeObserver?.observe(navbar as Element);

    return () => {
      observer?.disconnect();
      mobile.removeEventListener("change", onMobileChange);
      resizeObserver?.disconnect();
    };
  }, []);

  return (
    <section className="section food-body-section works-gallery" id="works-gallery" aria-labelledby="works-gallery-title">
        <div className="master-food works-layout">
          <span className="works-filter-marker" aria-hidden="true" ref={markerRef} />
          <div className="works-filter-bar" ref={filterBarRef}>
            <nav className="tabs-sticky works-filters" aria-label="Filter work by category">
              {filters.map((filter) => (
                <a
                  key={filter.id}
                  className={`tag-sticky work-filter${activeFilter === filter.id ? " w--current" : ""}`}
                  href={filter.href}
                  aria-current={activeFilter === filter.id ? "true" : undefined}
                  onClick={(event) => {
                    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                    event.preventDefault();
                    const url = new URL(window.location.href);
                    url.hash = filter.id === "all" ? "" : filter.id;
                    if (url.href !== window.location.href) history.pushState(null, "", url);
                    applyFilter(filter.id);
                    scrollToHeading(
                      window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
                    );
                  }}
                >
                  {filter.label}
                </a>
              ))}
            </nav>
          </div>
          <div className="food-item-list works-results">
            <h2 id="works-gallery-title" ref={headingRef}>
              {heading}
            </h2>
            <p className="works-note">Illustrative concepts for each service.</p>
            <div className="works-grid">
              {workItems.map((work) => (
                <article
                  key={work.id}
                  className="work-card"
                  id={work.id}
                  data-work-category={work.id}
                  hidden={activeFilter !== "all" && work.id !== activeFilter}
                >
                  <div className={`work-image${work.imageClassName ? ` ${work.imageClassName}` : ""}`}>
                    <img src={imageUrl(work.image)} alt="" loading="lazy" decoding="async" />
                  </div>
                  <div className="work-card-copy">
                    <p className="work-category">{work.categoryLabel}</p>
                    <h3>
                      <button
                        type="button"
                        className="work-card-trigger"
                        aria-haspopup="dialog"
                        aria-controls="work-sheet"
                        onClick={() =>
                          openWork(work.id, {
                            title: work.title,
                            categoryLabel: work.categoryLabel,
                            imageFile: work.image,
                          })
                        }
                      >
                        {work.title}
                      </button>
                    </h3>
                    <p>{work.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
    </section>
  );
}