import { createServiceSheet } from "./components/service-sheet.js";
import { serviceGalleries } from "./content/service-gallery.js";

const concepts = {
  "digital-printing": {
    overview: "This postcard concept uses a shared palette across several designs so the set feels consistent even when the cards are handed out individually.",
    sections: [
      { title: "Production considerations", items: ["Card stock that holds its shape", "A finish suited to handling or writing", "Consistent colour across the set"] },
    ],
    project: { staff: "Digital print operator", date: "2026-09-08", summary: "500 postcards printed across five designs." },
    contact: "Share your artwork, card size and quantities to discuss a postcard set of your own.",
  },
  "large-format-printing": {
    overview: "This roll-up banner concept uses large graphic shapes that can be seen at a distance. A freestanding format makes it useful in exhibition stands and event spaces where there may be no wall to mount a display.",
    sections: [
      { title: "Production considerations", items: ["Dimensions that fit the display area", "Artwork legible from the expected viewing distance", "A format suited to transport and setup"] },
    ],
    project: { staff: "Large-format print operator", date: "2026-09-16", summary: "Three roll-up banners printed and fitted to stands." },
    contact: "Tell us about your event and display space so we can discuss a banner that fits.",
  },
  "corporate-stationery": {
    overview: "The letterhead, envelope and business cards use the same colour palette and graphic details. Each piece serves a different purpose while keeping the brand recognisable across the set.",
    sections: [
      { title: "Production considerations", items: ["Paper that works for the intended use", "Consistent placement of logo and contact details", "A coordinated finish across the set"] },
    ],
    project: { staff: "Print and finishing team", date: "2026-10-05", summary: "250 business cards and 100 letterheads printed, plus 100 envelopes prepared." },
    contact: "Share your logo and the stationery items you need to discuss a coordinated set.",
  },
  signage: {
    overview: "This projecting blade sign concept uses a simple graphic mark and strong contrast. Its perpendicular position helps people recognise it while approaching from either direction.",
    sections: [
      { title: "Production considerations", items: ["Viewing distance and direction", "Available mounting space", "Materials suited to the location"] },
    ],
    project: { staff: "Sign production team", date: "2026-10-14", summary: "One double-sided projecting shopfront sign produced." },
    contact: "Share a photo of your shopfront and its dimensions so we can discuss signage options.",
  },
  "branded-merchandise": {
    overview: "This gift presentation concept carries the brand palette from the box to the ribbon and tissue. The packaging gives the set a consistent look before the gift is opened.",
    sections: [
      { title: "Production considerations", items: ["Box dimensions based on the items going inside", "Brand treatment across the packaging", "Quantities and the date gifts are needed"] },
    ],
    project: { staff: "Branding and finishing team", date: "2026-10-22", summary: "50 branded gift boxes prepared with matching ribbon and tissue." },
    contact: "Tell us about the recipients, occasion and quantities to discuss branded gift presentation.",
  },
  "promotional-materials": {
    overview: "The flyer gives readers a quick introduction, while the folded brochure leaves more room for details. A shared visual style connects the two when they are handed out separately.",
    sections: [
      { title: "Production considerations", items: ["Fold style and page count for the brochure", "Paper weight and size for each piece", "Quantities for each distribution point"] },
    ],
    project: { staff: "Print and finishing team", date: "2026-11-03", summary: "250 folded brochures and 1,000 flyers printed." },
    contact: "Share your artwork, quantities and campaign date so we can help plan your print materials.",
  },
};

const sheet = createServiceSheet({ id: "work-sheet", closeLabel: "Close work details" });
const gallery = document.getElementById("works-gallery");

gallery.addEventListener("click", (event) => {
  const trigger = event.target.closest(".work-card-trigger");
  if (!trigger) return;

  const card = trigger.closest("[data-work-category]");
  const concept = concepts[card.dataset.workCategory];
  if (!concept) return;

  sheet.open(trigger, {
    ...concept,
    subtitle: "Illustrative concept · " + card.querySelector(".work-category").textContent.trim(),
    image: card.querySelector(".work-image img").src,
    gallery: serviceGalleries[card.dataset.workCategory],
    preparation: "Use this concept as a starting point for your own brief. Share where the finished piece will be used, the dimensions or quantity you need, and any brand artwork you already have. The gallery includes related illustrations and materials to help you describe the style or finish you want.",
  });
});
