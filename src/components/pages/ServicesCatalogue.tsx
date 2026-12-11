"use client";

import { useServiceCategorySheet } from "@/components/sheets/ServiceCategorySheetProvider";
import { imageUrl, serviceOfferings } from "@/data/catalog";

export function ServicesCatalogue() {
  const sheet = useServiceCategorySheet();

  return (
    <section className="services-shell services-catalogue" id="catalogue" aria-labelledby="catalogue-title">
      <h2 id="catalogue-title">Printing and branding services</h2>
      <div className="services-catalogue-grid">
        {serviceOfferings.map((offering) => (
          <article
            key={offering.id}
            className="service-offering"
            data-service-category={offering.id}
            aria-labelledby={`${offering.id}-title`}
          >
            <div className="service-offering-visual" aria-hidden="true">
              <img
                className="service-offering-illustration"
                src={imageUrl(offering.illustration)}
                width={512}
                height={512}
                alt=""
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="service-offering-body">
              <h3 id={`${offering.id}-title`}>
                <button
                  type="button"
                  className="service-offering-trigger"
                  aria-haspopup="dialog"
                  aria-controls="service-sheet"
                  onClick={() => sheet?.openCategory(offering.id, offering.title)}
                >
                  {offering.title}
                </button>
              </h3>
              <p>{offering.teaser}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}