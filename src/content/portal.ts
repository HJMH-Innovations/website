import type { PortalClientRecord, PortalSettings } from "@/lib/portal-view";

/**
 * Client portal records. This is the file to edit.
 *
 * Share link: /portal (same for every client)
 * Sample password (replace before you send it to a real client): hjmh-portal
 *
 * Each client needs a unique password. HJMH gives them the site link and their password only.
 *
 * Settings below are the studio email and phone shown inside every portal.
 * A client only receives the jobs listed on their own record.
 *
 * Client milestones: Received, Queued, Printing, Hold, Ready, Delivered.
 * Completed jobs move into the Completed list. Every other status stays Active.
 *
 * Timeline: the client sees “Job received” until you add an update of type
 * "production" or "ready". Then `stages` is what they see. Add new updates at
 * the bottom of the list. The page shows the newest first.
 *
 * Update types: production, delay, ready, message.
 * Stage states: complete, in-progress, awaiting, on-hold.
 *
 * Leave prices, artwork, staff names, machines, and internal notes out of this file.
 */

export const portalSettings = {
  sessionHours: 12,
  email: "office@hjmhinnovations.com",
  phones: [
    { label: "+234 803 289 5860", href: "tel:+2348032895860" },
    { label: "+234 803 410 5215", href: "tel:+2348034105215" },
  ],
} satisfies PortalSettings;

export const portalClients: PortalClientRecord[] = [
  {
    slug: "lumina-events",
    name: "Lumina Events",
    password: "hjmh-portal",
    jobs: [
      {
        id: "exhibition-backdrop",
        title: "Exhibition backdrop",
        reference: "HJMH-2418",
        status: "Printing",
        product: "Large-format backdrop",
        quantity: "2",
        receivedOn: "2026-12-09",
        expectedCompletion: "2026-12-22",
        expectedDelivery: "2026-12-23",
        stages: [
          { id: "backdrop-received", label: "Received", state: "complete" },
          { id: "backdrop-queue", label: "In the queue", state: "complete" },
          { id: "backdrop-print", label: "Printing", state: "complete" },
          { id: "backdrop-finish", label: "Finishing", state: "on-hold" },
          { id: "backdrop-ready", label: "Ready", state: "awaiting" },
          { id: "backdrop-handover", label: "Handover", state: "awaiting" },
        ],
        updates: [
          {
            id: "backdrop-print-note",
            type: "production",
            publishedAt: "2026-12-15T11:20:00+01:00",
            message: "Printing is complete. Finishing is next.",
          },
          {
            id: "backdrop-delay",
            type: "delay",
            publishedAt: "2026-12-16T16:10:00+01:00",
            message:
              "Finishing is paused while a laminate delivery comes in. Expected completion is still 22 December.",
          },
        ],
      },
      {
        id: "business-cards",
        title: "Business cards",
        reference: "HJMH-2421",
        status: "Received",
        product: "Business cards",
        quantity: "500",
        receivedOn: "2026-12-16",
        expectedCompletion: "2026-12-24",
        expectedDelivery: "2026-12-24",
        stages: [
          { id: "cards-received", label: "Received", state: "complete" },
          { id: "cards-queue", label: "In the queue", state: "awaiting" },
          { id: "cards-print", label: "Printing", state: "awaiting" },
          { id: "cards-ready", label: "Ready", state: "awaiting" },
          { id: "cards-handover", label: "Handover", state: "awaiting" },
        ],
        updates: [],
      },
      {
        id: "roller-banners",
        title: "Roller banners",
        reference: "HJMH-2394",
        status: "Ready",
        product: "Roller banner",
        quantity: "4",
        receivedOn: "2026-12-02",
        expectedCompletion: "2026-12-17",
        expectedDelivery: "2026-12-18",
        stages: [
          { id: "banners-received", label: "Received", state: "complete" },
          { id: "banners-queue", label: "In the queue", state: "complete" },
          { id: "banners-print", label: "Printing", state: "complete" },
          { id: "banners-finish", label: "Finishing", state: "complete" },
          { id: "banners-ready", label: "Ready", state: "complete" },
          { id: "banners-handover", label: "Handover", state: "awaiting" },
        ],
        updates: [
          {
            id: "banners-production",
            type: "production",
            publishedAt: "2026-12-10T09:05:00+01:00",
            message: "The banners are printed and in finishing.",
          },
          {
            id: "banners-ready",
            type: "ready",
            publishedAt: "2026-12-17T08:40:00+01:00",
            message: "Your roller banners are ready for collection or delivery.",
          },
        ],
      },
      {
        id: "conference-programmes",
        title: "Conference programmes",
        reference: "HJMH-2311",
        status: "Delivered",
        product: "Conference programme",
        quantity: "300",
        receivedOn: "2026-11-04",
        expectedCompletion: "2026-11-18",
        expectedDelivery: "2026-11-19",
        stages: [
          { id: "programmes-received", label: "Received", state: "complete" },
          { id: "programmes-queue", label: "In the queue", state: "complete" },
          { id: "programmes-print", label: "Printing", state: "complete" },
          { id: "programmes-finish", label: "Finishing", state: "complete" },
          { id: "programmes-ready", label: "Ready", state: "complete" },
          { id: "programmes-handover", label: "Handover", state: "complete" },
        ],
        updates: [
          {
            id: "programmes-ready",
            type: "ready",
            publishedAt: "2026-11-18T13:15:00+01:00",
            message: "The programmes are packed and ready for collection.",
          },
          {
            id: "programmes-message",
            type: "message",
            publishedAt: "2026-11-19T10:00:00+01:00",
            message: "Collected from the studio. Thank you.",
          },
        ],
      },
    ],
  },
];

const slugs = new Set<string>();
const passwordKeys = new Set<string>();
for (const client of portalClients) {
  if (slugs.has(client.slug)) throw new Error(`Duplicate portal slug “${client.slug}”`);
  if (passwordKeys.has(client.password)) throw new Error(`Duplicate portal password on “${client.slug}”`);
  slugs.add(client.slug);
  passwordKeys.add(client.password);
}

export function listPortalSlugs() {
  return portalClients.map((client) => client.slug);
}

export function getPortalClientName(slug: string) {
  return portalClients.find((client) => client.slug === slug)?.name ?? null;
}

export function getPortalClient(slug: string) {
  return portalClients.find((client) => client.slug === slug) ?? null;
}
