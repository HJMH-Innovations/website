import { isPortalHostname } from "@/lib/portal-host";
import { portalApiStatus, portalApiUpdateLabel, portalStatusLabel, type PortalApiStatusKey } from "@/lib/portal-labels";

export type PortalPhoneContact = {
  label: string;
  href: string;
  whatsapp?: string;
};

export type PortalContact = {
  email: string;
  phones: PortalPhoneContact[];
};

export type PortalStageState = "complete" | "in-progress" | "awaiting" | "on-hold";

export type PortalUpdateType = "production" | "delay" | "ready" | "message";

export type PortalPublicStatus = (typeof portalApiStatus)[PortalApiStatusKey];

export type PortalStageRecord = {
  id: string;
  label: string;
  state: PortalStageState;
};

export type PortalUpdateRecord = {
  id: string;
  type: PortalUpdateType;
  publishedAt: string;
  message?: string;
};

export type PortalJobRecord = {
  id: string;
  title: string;
  reference: string;
  status: PortalPublicStatus;
  product: string;
  quantity: string;
  receivedOn: string;
  expectedCompletion: string | null;
  expectedDelivery: string | null;
  stages: PortalStageRecord[];
  updates: PortalUpdateRecord[];
};

export type PortalClientRecord = {
  slug: string;
  name: string;
  password: string;
  jobs: PortalJobRecord[];
};

export type PortalSettings = {
  sessionHours: number;
  email: string;
  phones: PortalPhoneContact[];
};

export type PortalUpdateView = {
  id: string;
  type: PortalUpdateType;
  typeLabel: string;
  publishedAt: string;
  publishedLabel: string;
  message: string | null;
};

export type PortalStageView = {
  id: string;
  label: string;
  state: PortalStageState;
  stateLabel: string;
};

export type PortalStatusHistoryView = {
  status: PortalPublicStatus;
  at: string;
  atLabel: string;
};

export type PortalJobView = {
  id: string;
  title: string;
  reference: string;
  status: PortalPublicStatus;
  bucket: "active" | "completed";
  product: string;
  quantity: string;
  receivedOn: string;
  receivedLabel: string;
  expectedCompletion: string | null;
  expectedCompletionLabel: string;
  expectedDelivery: string | null;
  expectedDeliveryLabel: string;
  latestUpdate: PortalUpdateView | null;
  progressPublished: boolean;
  timeline: PortalStageView[];
  statusHistory: PortalStatusHistoryView[];
  updates: PortalUpdateView[];
};

export type PortalAccountView = {
  slug: string;
  name: string;
  sessionHours: number;
  contact: PortalContact;
  jobs: PortalJobView[];
};

export type UnlockState = { error: string } | null;

const stageStateLabel: Record<PortalStageState, string> = {
  complete: "Complete",
  "in-progress": "In progress",
  awaiting: "Awaiting",
  "on-hold": "On hold",
};

const updateTypeLabel: Record<PortalUpdateType, string> = {
  production: portalApiUpdateLabel.STATUS,
  delay: portalApiUpdateLabel.DELAY,
  ready: portalApiUpdateLabel.READY,
  message: portalApiUpdateLabel.NOTE,
};

export function isPortalSlug(slug: string) {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) && slug.length <= 80;
}

export function statusKey(status: string) {
  switch (portalStatusLabel(status)) {
    case portalApiStatus.NEW:
      return "received";
    case portalApiStatus.QUEUED:
      return "queued";
    case portalApiStatus.IN_PROGRESS:
      return "production";
    case portalApiStatus.ON_HOLD:
      return "on-hold";
    case portalApiStatus.COMPLETED:
      return "ready";
    case portalApiStatus.DELIVERED:
      return "completed";
    default:
      return "other";
  }
}

function portalAccountPath() {
  if (typeof window !== "undefined" && isPortalHostname(window.location.hostname)) {
    return "/";
  }
  return "/portal";
}

export function portalPath(query?: {
  view?: "active" | "completed";
  job?: string;
}) {
  const params = new URLSearchParams();
  if (query?.view === "completed") params.set("view", "completed");
  if (query?.job) params.set("job", query.job);
  const search = params.toString();
  const base = portalAccountPath();
  return search ? `${base}?${search}` : base;
}

export function trackPath(token: string) {
  return `/track?id=${encodeURIComponent(token)}`;
}

const portalDateOnly = /^\d{4}-\d{2}-\d{2}$/;
const portalDateOptions = { day: "numeric", month: "short", year: "numeric" } as const;
const portalCalendarDay = new Intl.DateTimeFormat("en-GB", { ...portalDateOptions, timeZone: "UTC" });
const portalLagosDay = new Intl.DateTimeFormat("en-GB", { ...portalDateOptions, timeZone: "Africa/Lagos" });
const portalLagosTime = new Intl.DateTimeFormat("en-GB", {
  ...portalDateOptions,
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
  timeZone: "Africa/Lagos",
});

export function formatPortalDay(value: string | null) {
  if (!value) return "To be confirmed";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return (portalDateOnly.test(value) ? portalCalendarDay : portalLagosDay).format(date);
}

export function formatPortalWhen(value: string) {
  if (portalDateOnly.test(value)) return formatPortalDay(value);
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : portalLagosTime.format(date);
}

function toUpdateView(update: PortalUpdateRecord): PortalUpdateView {
  const message = update.message?.trim() ? update.message.trim() : null;
  return {
    id: update.id,
    type: update.type,
    typeLabel: updateTypeLabel[update.type],
    publishedAt: update.publishedAt,
    publishedLabel: formatPortalWhen(update.publishedAt),
    message,
  };
}

function compareJobs(
  bucket: "active" | "completed",
  left: Pick<PortalJobView, "expectedCompletion" | "title">,
  right: Pick<PortalJobView, "expectedCompletion" | "title">,
) {
  const a = left.expectedCompletion ?? "";
  const b = right.expectedCompletion ?? "";
  if (a !== b) {
    if (!a) return 1;
    if (!b) return -1;
    return bucket === "active" ? a.localeCompare(b) : b.localeCompare(a);
  }
  return left.title.localeCompare(right.title);
}

export function toPortalAccount(
  client: Pick<PortalClientRecord, "slug" | "name" | "jobs">,
  settings: PortalSettings,
): PortalAccountView {
  const ids = new Set<string>();
  const references = new Set<string>();
  for (const job of client.jobs) {
    if (ids.has(job.id)) throw new Error(`Duplicate job id “${job.id}” on ${client.slug}`);
    if (references.has(job.reference)) {
      throw new Error(`Duplicate job reference “${job.reference}” on ${client.slug}`);
    }
    ids.add(job.id);
    references.add(job.reference);
  }

  const jobs = client.jobs.map((job) => {
    const updates = [...job.updates]
      .sort((left, right) => {
        const a = Date.parse(left.publishedAt);
        const b = Date.parse(right.publishedAt);
        if (Number.isNaN(a) && Number.isNaN(b)) return 0;
        if (Number.isNaN(a)) return 1;
        if (Number.isNaN(b)) return -1;
        return b - a;
      })
      .map(toUpdateView);
    const progressPublished = job.updates.some(
      (update) => update.type === "production" || update.type === "ready",
    );
    const timeline =
      progressPublished && job.stages.length > 0
        ? job.stages.map((stage) => ({
            id: stage.id,
            label: stage.label,
            state: stage.state,
            stateLabel: stageStateLabel[stage.state],
          }))
        : [
            {
              id: `${job.id}-received`,
              label: "Job received",
              state: "complete" as const,
              stateLabel: "Complete",
            },
          ];

    return {
      id: job.id,
      title: job.title,
      reference: job.reference,
      status: job.status,
      bucket:
        job.status === portalApiStatus.COMPLETED || job.status === portalApiStatus.DELIVERED
          ? ("completed" as const)
          : ("active" as const),
      product: job.product,
      quantity: job.quantity,
      receivedOn: job.receivedOn,
      receivedLabel: formatPortalDay(job.receivedOn),
      expectedCompletion: job.expectedCompletion,
      expectedCompletionLabel: formatPortalDay(job.expectedCompletion),
      expectedDelivery: job.expectedDelivery,
      expectedDeliveryLabel: formatPortalDay(job.expectedDelivery),
      latestUpdate: updates[0] ?? null,
      progressPublished,
      timeline,
      statusHistory: [],
      updates,
    };
  });

  const active = jobs.filter((job) => job.bucket === "active").sort((a, b) => compareJobs("active", a, b));
  const completed = jobs
    .filter((job) => job.bucket === "completed")
    .sort((a, b) => compareJobs("completed", a, b));

  return {
    slug: client.slug,
    name: client.name,
    sessionHours: settings.sessionHours,
    contact: { email: settings.email, phones: settings.phones },
    jobs: [...active, ...completed],
  };
}
