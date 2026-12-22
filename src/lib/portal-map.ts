import { portalSettings } from "@/content/portal";
import type { PortalJobDetail, PortalJobListItem } from "@/lib/portal-api";
import {
  jobBucketFromStatus,
  portalApiStageLabel,
  portalApiStatus,
  portalApiUpdateKind,
  portalApiUpdateLabel,
  portalCurrentStatusRaw,
  portalStatusLabel,
  type PortalApiStageState,
  type PortalApiUpdateKind,
} from "@/lib/portal-labels";
import {
  formatPortalDay,
  formatPortalWhen,
  type PortalAccountView,
  type PortalContact,
  type PortalJobView,
  type PortalPublicStatus,
  type PortalStageState,
  type PortalUpdateType,
} from "@/lib/portal-view";

const stageMap: Record<PortalApiStageState, PortalStageState> = {
  DONE: "complete",
  ACTIVE: "in-progress",
  WAITING: "awaiting",
  ON_HOLD: "on-hold",
};

function mapUpdateKind(kind: string | null): PortalUpdateType | null {
  if (!kind || !(kind in portalApiUpdateKind)) return null;
  return portalApiUpdateKind[kind as PortalApiUpdateKind];
}

function mapLatestUpdate(item: PortalJobListItem) {
  const type = mapUpdateKind(item.latestKind);
  if (!type || !item.lastUpdate) return null;
  const kind = item.latestKind as PortalApiUpdateKind;
  return {
    id: `${item.id}-latest`,
    type,
    typeLabel: portalApiUpdateLabel[kind],
    publishedAt: item.lastUpdate,
    publishedLabel: formatPortalWhen(item.lastUpdate),
    message: item.latestMessage?.trim() ? item.latestMessage.trim() : null,
  };
}

function phoneEntry(raw: string): PortalContact["phones"][number] | null {
  const label = raw.trim();
  if (!label) return null;
  const hrefDigits = label.replace(/[^\d+]/g, "");
  const digits = hrefDigits.replace(/\D/g, "");
  return {
    label,
    href: hrefDigits ? `tel:${hrefDigits}` : `tel:${label}`,
    whatsapp: digits ? `https://wa.me/${digits}` : undefined,
  };
}

export function phonesFromContactPhone(contactPhone: string | null | undefined) {
  if (!contactPhone?.trim()) return portalSettings.phones;
  const parts = contactPhone
    .split(/[,;|]|\s+\/\s+/)
    .map((part) => part.trim())
    .filter(Boolean);
  const phones = parts.map(phoneEntry).filter((entry): entry is NonNullable<typeof entry> => Boolean(entry));
  return phones.length > 0 ? phones : portalSettings.phones;
}

export function contactFromApi(contact: {
  contactEmail: string | null;
  contactPhone: string | null;
}): PortalContact {
  return {
    email: contact.contactEmail?.trim() || portalSettings.email,
    phones: phonesFromContactPhone(contact.contactPhone),
  };
}

export function defaultPortalContact(): PortalContact {
  return contactFromApi({ contactEmail: null, contactPhone: null });
}

function mapTimeline(
  timeline: { label: string; state: string }[],
  jobId: string,
) {
  if (timeline.length === 0) {
    return [
      {
        id: `${jobId}-received`,
        label: "Job received",
        state: "complete" as const,
        stateLabel: "Complete",
      },
    ];
  }

  return timeline.map((stage, index) => {
    const apiState = (stage.state in portalApiStageLabel ? stage.state : "WAITING") as PortalApiStageState;
    const state = stageMap[apiState];
    return {
      id: `${jobId}-stage-${index}`,
      label: stage.label,
      state,
      stateLabel: portalApiStageLabel[apiState],
    };
  });
}

function mapJobDetail(job: PortalJobDetail): PortalJobView {
  const latestStatus = portalCurrentStatusRaw(job.status, job.statusHistory);
  const status = portalStatusLabel(latestStatus) as PortalPublicStatus;
  const bucket = jobBucketFromStatus(latestStatus);
  const updates = job.publishedUpdates
    .map((update) => {
      const type = mapUpdateKind(update.kind);
      if (!type) return null;
      const kind = update.kind as PortalApiUpdateKind;
      const message = update.message?.trim() ? update.message.trim() : null;
      return {
        id: update.id,
        type,
        typeLabel: portalApiUpdateLabel[kind],
        publishedAt: update.createdAt,
        publishedLabel: formatPortalWhen(update.createdAt),
        message,
      };
    })
    .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry));

  const statusHistory = (job.statusHistory ?? []).map(({ status, at }) => ({
    status: portalApiStatus[status],
    at,
    atLabel: formatPortalWhen(at),
  }));

  return {
    id: job.id,
    title: job.title,
    reference: job.reference,
    status,
    bucket,
    product: job.product,
    quantity: String(job.quantity),
    receivedOn: job.receivedAt,
    receivedLabel: formatPortalDay(job.receivedAt),
    expectedCompletion: job.expectedCompletion,
    expectedCompletionLabel: formatPortalDay(job.expectedCompletion),
    expectedDelivery: job.expectedDelivery,
    expectedDeliveryLabel: formatPortalDay(job.expectedDelivery),
    latestUpdate: updates[0] ?? null,
    progressPublished: job.timeline.length > 0,
    timeline: mapTimeline(job.timeline, job.id),
    statusHistory,
    updates,
  };
}

export function mapListItem(item: PortalJobListItem, bucket: "active" | "completed"): PortalJobView {
  const latestStatus = portalCurrentStatusRaw(item.status, item.statusHistory);
  const status = portalStatusLabel(latestStatus) as PortalPublicStatus;
  return {
    id: item.id,
    title: item.title,
    reference: item.reference,
    status,
    bucket,
    product: "",
    quantity: "",
    receivedOn: "",
    receivedLabel: "To be confirmed",
    expectedCompletion: item.expectedCompletion,
    expectedCompletionLabel: formatPortalDay(item.expectedCompletion),
    expectedDelivery: null,
    expectedDeliveryLabel: formatPortalDay(null),
    latestUpdate: mapLatestUpdate(item),
    progressPublished: false,
    statusHistory: [],
    timeline: [
      {
        id: `${item.id}-received`,
        label: "Job received",
        state: "complete",
        stateLabel: "Complete",
      },
    ],
    updates: [],
  };
}

export function buildPortalAccount(input: {
  slug: string;
  name: string;
  contact: PortalContact;
  activeJobs: PortalJobListItem[];
  completedJobs: PortalJobListItem[];
  jobDetails: Map<string, PortalJobView>;
}): PortalAccountView {
  const merge = (item: PortalJobListItem, bucket: "active" | "completed") =>
    input.jobDetails.get(item.id) ?? mapListItem(item, bucket);

  const jobs = [
    ...input.activeJobs.map((job) => merge(job, "active")),
    ...input.completedJobs.map((job) => merge(job, "completed")),
  ];
  const listedIds = new Set(jobs.map((job) => job.id));
  for (const detail of input.jobDetails.values()) {
    if (!listedIds.has(detail.id)) jobs.push(detail);
  }

  return {
    slug: input.slug,
    name: input.name,
    sessionHours: 12,
    contact: input.contact,
    jobs,
  };
}

export { mapJobDetail };
