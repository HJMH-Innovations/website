import type {
  GalleryImage,
  ServiceCategoryId,
  ServiceDetails,
  ServiceOffering,
  WorkConcept,
  WorkItem,
} from "@/types/content";

export const serviceOfferings: ServiceOffering[] = [
  {
    id: "digital-printing",
    title: "Digital Printing",
    teaser: "Sharp, dependable prints for everything from single copies to bulk orders.",
    illustration: "illustration-digital-printing.webp",
  },
  {
    id: "large-format-printing",
    title: "Large-Format Printing",
    teaser: "Make a bigger impression with banners, vinyl prints and roll-up displays.",
    illustration: "illustration-large-format-printing.webp",
  },
  {
    id: "corporate-stationery",
    title: "Corporate Stationery",
    teaser: "Present your business professionally with branded stationery.",
    illustration: "illustration-corporate-stationery.webp",
  },
  {
    id: "signage",
    title: "Signage",
    teaser: "Create visible, distinctive spaces with shopfront, indoor and directional signage.",
    illustration: "illustration-signage.webp",
  },
  {
    id: "branded-merchandise",
    title: "Branded Merchandise",
    teaser: "Put your brand in people's hands with personalised merchandise and gifts.",
    illustration: "illustration-branded-merchandise.webp",
  },
  {
    id: "promotional-materials",
    title: "Promotional Materials",
    teaser: "Communicate your message with flyers, brochures, posters and campaign materials.",
    illustration: "illustration-promotional-materials.webp",
  },
];

const proof: GalleryImage = {
  file: "print-proof.webp",
  alt: "Technician checking a navy and amber colour proof",
};
const swatches: GalleryImage = {
  file: "floating-paper-swatches.webp",
  alt: "Fan of paper and finish swatches",
};
const campaign: GalleryImage = {
  file: "featured-print-materials.webp",
  alt: "Cobalt and amber campaign poster, brochure and postcards",
};
const stationery: GalleryImage = {
  file: "about-branding-materials.webp",
  alt: "Hands arranging print and branding materials on a workbench",
};

export const serviceGalleries: Record<ServiceCategoryId, GalleryImage[]> = {
  "digital-printing": [
    { file: "service-digital-printing.webp", alt: "Colourful printed postcards" },
    {
      file: "illustration-digital-printing.webp",
      alt: "Illustration of a digital press outputting printed sheets",
    },
    proof,
  ],
  "large-format-printing": [
    { file: "service-large-format-printing.webp", alt: "Blue roll-up exhibition banner" },
    {
      file: "illustration-large-format-printing.webp",
      alt: "Illustration of a roll-up display and stand",
    },
    campaign,
  ],
  "corporate-stationery": [
    { file: "service-corporate-stationery.webp", alt: "Matching letterhead, business cards and envelope" },
    stationery,
    swatches,
  ],
  signage: [
    { file: "service-signage.webp", alt: "Blue and gold projecting shopfront sign" },
    { file: "illustration-signage.webp", alt: "Illustration of a blade sign and mounting bracket" },
    { file: "service-large-format-printing.webp", alt: "Related example of an indoor freestanding display" },
  ],
  "branded-merchandise": [
    { file: "illustration-branded-merchandise.webp", alt: "Blue and amber gift box with ribbon" },
    swatches,
    stationery,
  ],
  "promotional-materials": [
    { file: "service-promotional-materials.webp", alt: "Folded brochure and coordinated flyers" },
    campaign,
    {
      file: "illustration-promotional-materials.webp",
      alt: "Illustration of an open brochure and fanned flyers",
    },
  ],
};

export const serviceDetails: Record<ServiceCategoryId, ServiceDetails> = {
  "digital-printing": {
    image: "service-digital-printing.webp",
    subtitle: "Clear, dependable prints for single copies, short runs and bulk orders.",
    overview:
      "Digital printing covers everyday documents, colour handouts and materials for meetings or events. Tell us how the finished piece will be used so we can help you settle on a paper weight, size and finish.",
    preparation:
      "Decide which settings matter most before you send your file. A handout may need a lightweight paper that is easy to distribute, while a postcard benefits from a stiffer stock. If you are printing artwork that reaches the edge, include bleed and keep important text away from the trim line. For a repeat run, share a previous copy or proof so there is a reference for colour and finish.",
    sections: [
      {
        title: "What you can print",
        items: ["Single copies and short runs", "Business documents and handouts", "Bulk print orders"],
      },
      {
        title: "What to share with us",
        text: "Send your artwork or document, the number of copies and the finished size. Let us know if you need colour, double-sided printing or a particular paper stock.",
      },
    ],
    contact: "Share your file, quantity and preferred completion date so we can discuss your print order.",
  },
  "large-format-printing": {
    image: "service-large-format-printing.webp",
    subtitle: "Banners, vinyl prints and roll-up displays for promotions and events.",
    overview:
      "The best display format depends on where it will go, how far away people will read it and how long it needs to stay up. A roll-up banner suits a portable display, while vinyl can make use of a shop window or other suitable surface.",
    preparation:
      "Start by measuring the position where the display will sit, including any limits on width, height or clearance. Artwork with fine details may read well on a screen but disappear at exhibition distance. Keep the key message large and leave room around edges, fastenings or the roll-up mechanism. Tell us if the piece will travel between venues or remain in one location.",
    sections: [
      {
        title: "Display options",
        items: ["Banners for events and promotions", "Vinyl prints for retail and display surfaces", "Roll-up banners for exhibitions and presentations"],
      },
      {
        title: "What to measure",
        text: "Send the finished width and height, or the dimensions of the space. Tell us whether the display is for indoor or outdoor use and how you plan to put it up.",
      },
    ],
    contact: "Share the dimensions, artwork and intended use so we can discuss a suitable display format.",
  },
  "corporate-stationery": {
    image: "service-corporate-stationery.webp",
    subtitle: "Business cards, letterheads and folders with a consistent look.",
    overview:
      "Coordinated stationery keeps your brand recognisable across introductions, correspondence and presentations. We can help you choose suitable materials for items people carry, write on or use to present documents.",
    preparation:
      "Choose the items you use together in a typical meeting or customer exchange. A business card needs to be durable enough to carry, while letterhead may need to run through an office printer. Confirm the names, addresses and contact details for each version before printing. Keeping these details in one approved set of files makes it easier to reorder and update individual items.",
    sections: [
      {
        title: "Stationery options",
        items: [
          "Business cards for introductions and networking",
          "Letterheads for formal correspondence",
          "Corporate folders for proposals and presentation packs",
        ],
      },
      {
        title: "What to prepare",
        text: "Have your logo files, brand colours and the exact contact details or staff names ready. Tell us if the same design needs to be printed in several versions.",
      },
    ],
    contact: "Tell us which stationery items and quantities you need, and share any brand guidelines you have.",
  },
  signage: {
    image: "service-signage.webp",
    subtitle: "Shopfront, directional and indoor signage that helps people find their way.",
    overview:
      "Signage needs to be clear from the place where people actually see it. Tell us whether customers are passing on foot, approaching a shop entrance or looking for a room inside a building, so we can discuss layout, size and placement.",
    preparation:
      "Photograph the site from the direction visitors approach and mark the proposed sign position. Look for obstructions, changes in lighting and the distance at which someone needs to read the message. A directional sign may need only an arrow and a short label, while a shopfront sign should identify the business quickly. Share the site conditions when discussing materials and placement.",
    sections: [
      {
        title: "Signage options",
        items: [
          "Shopfront signs to identify your premises",
          "Directional signs to guide visitors",
          "Indoor graphics for offices and commercial spaces",
        ],
      },
      {
        title: "What to share about the site",
        text: "Send a photograph of the location, the available dimensions and the wording or logo you want to display. Flag any viewing-distance or placement constraints.",
      },
    ],
    contact: "Share a photo of the site and the approximate dimensions so we can discuss your signage.",
  },
  "branded-merchandise": {
    image: "illustration-branded-merchandise.webp",
    subtitle: "Personalised gift items for customers, teams and events.",
    overview:
      "Choose gift items around the people receiving them and the occasion. A clear brief helps us discuss how your branding should appear and how the finished items should be presented together.",
    preparation:
      "Start with the occasion and who will receive the gifts. Decide what the recipient should see first when they open the package, and whether the items need to travel or be handed out at a venue. Provide your logo in a format suitable for artwork and specify where you would like it to appear. Let us know if packages need individual names or if one presentation should be repeated across the full quantity.",
    sections: [
      {
        title: "When to use branded gifts",
        items: [
          "Corporate gifting and customer appreciation",
          "Employee gifts and recognition",
          "Event giveaways and promotional campaigns",
        ],
      },
      {
        title: "What to include in your brief",
        text: "Tell us who the gifts are for, how many you need and how you’d like your branding to appear. Share logo artwork and any preferred presentation or packaging.",
      },
    ],
    contact: "Tell us about the occasion, recipients and quantities so we can discuss suitable gift options.",
  },
  "promotional-materials": {
    image: "service-promotional-materials.webp",
    subtitle: "Flyers, brochures and posters for campaigns, events and promotions.",
    overview:
      "Choose the format around how the message will reach people. Flyers suit handouts, brochures give you room for more detail, and posters help publicise a message where people can see it at a glance.",
    preparation:
      "Decide what someone should do after seeing the material, whether that is visiting a stand, reading more or contacting your business. Keep the main message easy to find and use the format to control the amount of detail. If a campaign uses several pieces, share them together so colour, imagery and contact information can stay consistent. Allow for distribution and setup when setting your completion date.",
    sections: [
      {
        title: "Campaign materials",
        items: ["Flyers and handouts", "Folded brochures", "Posters and coordinated campaign materials"],
      },
      {
        title: "What to prepare",
        text: "Share the campaign artwork, required quantities and where the materials will be distributed or displayed. If you need a brochure, include the page count or fold style if you know it.",
      },
    ],
    contact: "Share your campaign format, quantities and launch date so we can help plan the print run.",
  },
};

export const workItems: WorkItem[] = [
  {
    id: "digital-printing",
    title: "Colour postcard set",
    categoryLabel: "Digital Printing",
    description: "A set of graphic postcards showing colour, sharp detail and consistent print across a short run.",
    image: "service-digital-printing.webp",
  },
  {
    id: "large-format-printing",
    title: "Roll-up exhibition banner",
    categoryLabel: "Large-Format Printing",
    description: "A freestanding display concept for exhibitions, presentations and promotions.",
    image: "service-large-format-printing.webp",
  },
  {
    id: "corporate-stationery",
    title: "Coordinated business stationery",
    categoryLabel: "Corporate Stationery",
    description: "Letterhead and business cards that carry a consistent visual identity across everyday communications.",
    image: "service-corporate-stationery.webp",
  },
  {
    id: "signage",
    title: "Projecting shopfront sign",
    categoryLabel: "Signage",
    description: "A blade sign concept designed to remain visible to people approaching from either direction.",
    image: "service-signage.webp",
  },
  {
    id: "branded-merchandise",
    title: "Branded gift packaging",
    categoryLabel: "Branded Merchandise",
    description: "A presentation box concept for corporate gifts and events.",
    image: "illustration-branded-merchandise.webp",
    imageClassName: "work-image-cutout",
  },
  {
    id: "promotional-materials",
    title: "Brochure and flyer set",
    categoryLabel: "Promotional Materials",
    description: "A folded brochure and coordinated flyers for a campaign or event.",
    image: "service-promotional-materials.webp",
  },
];

export const workConcepts: Record<ServiceCategoryId, WorkConcept> = {
  "digital-printing": {
    overview:
      "This postcard concept uses a shared palette across several designs so the set feels consistent even when the cards are handed out individually.",
    sections: [
      {
        title: "Production considerations",
        items: ["Card stock that holds its shape", "A finish suited to handling or writing", "Consistent colour across the set"],
      },
    ],
    project: {
      staff: "Digital print operator",
      date: "2026-09-08",
      summary: "500 postcards printed across five designs.",
    },
    contact: "Share your artwork, card size and quantities to discuss a postcard set of your own.",
  },
  "large-format-printing": {
    overview:
      "This roll-up banner concept uses large graphic shapes that can be seen at a distance. A freestanding format makes it useful in exhibition stands and event spaces where there may be no wall to mount a display.",
    sections: [
      {
        title: "Production considerations",
        items: [
          "Dimensions that fit the display area",
          "Artwork legible from the expected viewing distance",
          "A format suited to transport and setup",
        ],
      },
    ],
    project: {
      staff: "Large-format print operator",
      date: "2026-09-16",
      summary: "Three roll-up banners printed and fitted to stands.",
    },
    contact: "Tell us about your event and display space so we can discuss a banner that fits.",
  },
  "corporate-stationery": {
    overview:
      "The letterhead, envelope and business cards use the same colour palette and graphic details. Each piece serves a different purpose while keeping the brand recognisable across the set.",
    sections: [
      {
        title: "Production considerations",
        items: [
          "Paper that works for the intended use",
          "Consistent placement of logo and contact details",
          "A coordinated finish across the set",
        ],
      },
    ],
    project: {
      staff: "Print and finishing team",
      date: "2026-10-05",
      summary: "250 business cards and 100 letterheads printed, plus 100 envelopes prepared.",
    },
    contact: "Share your logo and the stationery items you need to discuss a coordinated set.",
  },
  signage: {
    overview:
      "This projecting blade sign concept uses a simple graphic mark and strong contrast. Its perpendicular position helps people recognise it while approaching from either direction.",
    sections: [
      {
        title: "Production considerations",
        items: ["Viewing distance and direction", "Available mounting space", "Materials suited to the location"],
      },
    ],
    project: {
      staff: "Sign production team",
      date: "2026-10-14",
      summary: "One double-sided projecting shopfront sign produced.",
    },
    contact: "Share a photo of your shopfront and its dimensions so we can discuss signage options.",
  },
  "branded-merchandise": {
    overview:
      "This gift presentation concept carries the brand palette from the box to the ribbon and tissue. The packaging gives the set a consistent look before the gift is opened.",
    sections: [
      {
        title: "Production considerations",
        items: [
          "Box dimensions based on the items going inside",
          "Brand treatment across the packaging",
          "Quantities and the date gifts are needed",
        ],
      },
    ],
    project: {
      staff: "Branding and finishing team",
      date: "2026-10-22",
      summary: "50 branded gift boxes prepared with matching ribbon and tissue.",
    },
    contact: "Tell us about the recipients, occasion and quantities to discuss branded gift presentation.",
  },
  "promotional-materials": {
    overview:
      "The flyer gives readers a quick introduction, while the folded brochure leaves more room for details. A shared visual style connects the two when they are handed out separately.",
    sections: [
      {
        title: "Production considerations",
        items: [
          "Fold style and page count for the brochure",
          "Paper weight and size for each piece",
          "Quantities for each distribution point",
        ],
      },
    ],
    project: {
      staff: "Print and finishing team",
      date: "2026-11-03",
      summary: "250 folded brochures and 1,000 flyers printed.",
    },
    contact: "Share your artwork, quantities and campaign date so we can help plan your print materials.",
  },
};

export const workSheetPreparation =
  "Use this concept as a starting point for your own brief. Share where the finished piece will be used, the dimensions or quantity you need, and any brand artwork you already have. The gallery includes related illustrations and materials to help you describe the style or finish you want.";

export const imageBasePath = "/assets/images/";

export function imageUrl(file: string) {
  return `${imageBasePath}${file}`;
}