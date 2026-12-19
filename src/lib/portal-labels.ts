export const portalApiStatus = {
  NEW: "Received",
  QUEUED: "Queued",
  IN_PROGRESS: "Printing",
  ON_HOLD: "Hold",
  COMPLETED: "Ready",
  DELIVERED: "Delivered",
} as const;

export type PortalApiStatusKey = keyof typeof portalApiStatus;

export const portalApiUpdateKind = {
  STATUS: "production",
  DELAY: "delay",
  READY: "ready",
  NOTE: "message",
} as const;

export type PortalApiUpdateKind = keyof typeof portalApiUpdateKind;

export const portalApiUpdateLabel: Record<PortalApiUpdateKind, string> = {
  STATUS: "Update",
  DELAY: "Delay",
  READY: "Ready",
  NOTE: "Note",
};

export const portalApiStageLabel = {
  DONE: "Complete",
  ACTIVE: "In progress",
  WAITING: "Awaiting",
  ON_HOLD: "On hold",
} as const;

export type PortalApiStageState = keyof typeof portalApiStageLabel;

export function portalStatusLabel(status: string) {
  return portalApiStatus[status as PortalApiStatusKey] ?? status;
}

/** Latest production milestone (statusHistory) when present; otherwise the published snapshot. */
export function portalCurrentStatusRaw(
  status: string,
  statusHistory?: readonly { status: string }[],
) {
  const latest = statusHistory?.at(-1)?.status;
  return latest ?? status;
}

export function jobBucketFromStatus(status: string): "active" | "completed" {
  return status === "COMPLETED" || status === "DELIVERED" ? "completed" : "active";
}

export const portalProgressSteps = (
  ["NEW", "QUEUED", "IN_PROGRESS", "COMPLETED", "DELIVERED"] as const
).map((key) => ({ key, label: portalApiStatus[key] }));

export function progressIndexFromStatus(status: string) {
  const label = portalStatusLabel(status);
  const milestone = label === portalApiStatus.ON_HOLD ? portalApiStatus.IN_PROGRESS : label;
  return Math.max(0, portalProgressSteps.findIndex((step) => step.label === milestone));
}

export function progressStateFromStatus(status: string, index: number) {
  const current = progressIndexFromStatus(status);
  if (index < current) return "done" as const;
  if (index === current) {
    return portalStatusLabel(status) === portalApiStatus.ON_HOLD ? ("hold" as const) : ("active" as const);
  }
  return "wait" as const;
}

export function isPortalAccessId(value: string) {
  return /^[A-Za-z]{1,5}$/.test(value) || /^[A-Za-z0-9_-]{32}$/.test(value);
}
