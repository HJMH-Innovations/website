import type { PortalApiStatusKey } from "@/lib/portal-labels";

const storageKey = "hjmh_portal_tokens";

const baseUrl = (process.env.API_BASE_URL ?? "").replace(/\/+$/, "");

export function portalApiUrl(path: string) {
  if (!baseUrl) {
    throw new Error(
      "Set API_BASE_URL to the portal API base (for example http://127.0.0.1:3001/api/v1).",
    );
  }
  return `${baseUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

export class PortalApiError extends Error {
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export type PortalTokens = {
  accessToken: string;
  refreshToken: string;
  expiresAt: number;
  portalId: string;
  clientName: string;
};

type AuthPayload = {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
  tokenType: "Bearer";
  client: { name: string; portalId?: string };
  access?: { slug: string; version?: number };
};

export type PortalContactResponse = {
  contactEmail: string | null;
  contactPhone: string | null;
};

export type PortalJobListItem = {
  id: string;
  reference: string;
  title: string;
  expectedCompletion: string | null;
  status: string;
  statusHistory?: PortalStatusHistoryEntry[];
  latestMessage: string | null;
  lastUpdate: string | null;
  latestKind: string | null;
};

export type PortalJobsResponse = {
  items: PortalJobListItem[];
  total: number;
  page: number;
  pageSize: number;
  client: { name: string };
  contact: { contactEmail: string | null; contactPhone: string | null };
  notices: {
    deliveredAt: string;
    update: {
      id: string;
      kind: string;
      message: string | null;
      createdAt: string;
      job: { id: string; title: string; reference: string };
    };
  }[];
};

export type PortalStatusHistoryEntry = {
  status: PortalApiStatusKey;
  at: string;
  kind: "STATUS" | "READY";
};

export type PortalJobDetail = {
  id: string;
  reference: string;
  title: string;
  product: string;
  quantity: number;
  receivedAt: string;
  expectedCompletion: string | null;
  expectedDelivery: string | null;
  status: string;
  statusHistory?: PortalStatusHistoryEntry[];
  timeline: { label: string; state: string }[];
  publishedUpdates: { id: string; kind: string; message: string | null; createdAt: string }[];
  contact: { contactEmail: string | null; contactPhone: string | null };
};

function persist(tokens: PortalTokens | null) {
  if (typeof sessionStorage === "undefined") return;
  if (!tokens) {
    sessionStorage.removeItem(storageKey);
    return;
  }
  sessionStorage.setItem(storageKey, JSON.stringify(tokens));
}

export function loadPortalTokens(): PortalTokens | null {
  if (typeof sessionStorage === "undefined") return null;
  const raw = sessionStorage.getItem(storageKey);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as PortalTokens;
    if (!parsed.accessToken || !parsed.refreshToken || !parsed.portalId) return null;
    return parsed;
  } catch {
    return null;
  }
}

function fromAuthResponse(data: AuthPayload): PortalTokens {
  const slug = data.access?.slug ?? data.client.portalId;
  if (!slug) throw new Error("The portal did not return an account slug.");
  return {
    accessToken: data.accessToken,
    refreshToken: data.refreshToken,
    expiresAt: Date.now() + data.expiresIn * 1000,
    portalId: slug,
    clientName: data.client.name,
  };
}

async function parseJson(response: Response) {
  if (response.status === 204) return undefined;
  return response.json();
}

function portalErrorMessage(data: unknown, fallback: string) {
  if (data && typeof data === "object" && "error" in data) {
    const message = (data as { error?: { message?: string } }).error?.message;
    if (typeof message === "string" && message.trim()) return message.trim();
  }
  return fallback;
}

export async function portalSignIn(email: string, password: string) {
  const response = await fetch(portalApiUrl("/portal/auth/sign-in"), {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  const data = await parseJson(response);
  if (!response.ok) {
    throw new PortalApiError(response.status, portalErrorMessage(data, "Sign-in failed."));
  }
  const tokens = fromAuthResponse(data as AuthPayload);
  persist(tokens);
  return tokens;
}

export async function fetchPortalShare(token: string, signal?: AbortSignal) {
  const response = await fetch(portalApiUrl(`/portal/share/${encodeURIComponent(token)}`), {
    signal,
    credentials: "omit",
  });
  const data = await parseJson(response).catch(() => undefined);
  if (!response.ok) {
    throw new PortalApiError(
      response.status,
      portalErrorMessage(data, response.status === 401 ? "This link is not valid." : "Unable to open this track link."),
    );
  }
  const job = data as PortalJobDetail | undefined;
  if (!job?.title || !job.reference) {
    throw new PortalApiError(401, "This link is not valid.");
  }
  return {
    ...job,
    id: job.id || token,
    timeline: job.timeline ?? [],
    publishedUpdates: job.publishedUpdates ?? [],
    contact: job.contact ?? { contactEmail: null, contactPhone: null },
  };
}

export async function refreshPortalTokens(): Promise<PortalTokens | null> {
  const current = loadPortalTokens();
  const response = await fetch(portalApiUrl("/portal/auth/refresh"), {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(current?.refreshToken ? { refreshToken: current.refreshToken } : {}),
  });
  const data = await parseJson(response);
  if (!response.ok) {
    persist(null);
    return null;
  }
  const tokens = fromAuthResponse(data as AuthPayload);
  persist(tokens);
  return tokens;
}

export async function portalSignOut() {
  const current = loadPortalTokens();
  try {
    await fetch(portalApiUrl("/portal/auth/sign-out"), {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(current?.refreshToken ? { refreshToken: current.refreshToken } : {}),
    });
  } finally {
    persist(null);
  }
}

export async function portalLock(slug: string, tokens: PortalTokens) {
  await fetch(portalApiUrl(`/portal/${encodeURIComponent(slug)}/lock`), {
    method: "POST",
    credentials: "include",
    headers: {
      Authorization: `Bearer ${tokens.accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({}),
  });
  await portalSignOut();
}

export async function portalRequest<T>(
  path: string,
  options: { signal?: AbortSignal; method?: "GET" | "POST"; body?: object } = {},
): Promise<T> {
  let tokens = loadPortalTokens();
  if (tokens && tokens.expiresAt <= Date.now() + 60_000) {
    tokens = await refreshPortalTokens();
  }
  if (!tokens) throw new PortalApiError(401, "Sign in to continue.");

  async function call(auth: PortalTokens) {
    return fetch(portalApiUrl(path), {
      method: options.method ?? (options.body ? "POST" : "GET"),
      credentials: "include",
      headers: {
        Authorization: `Bearer ${auth.accessToken}`,
        ...(options.body ? { "Content-Type": "application/json" } : {}),
      },
      body: options.body ? JSON.stringify(options.body) : undefined,
      signal: options.signal,
    });
  }

  let response = await call(tokens);
  if (response.status === 401) {
    const refreshed = await refreshPortalTokens();
    if (!refreshed) throw new PortalApiError(401, "Sign in to continue.");
    tokens = refreshed;
    response = await call(tokens);
  }

  const data = await parseJson(response);
  if (!response.ok) {
    throw new PortalApiError(response.status, portalErrorMessage(data, "The request failed."));
  }
  return data as T;
}

export async function fetchPortalPublicContact(signal?: AbortSignal) {
  const response = await fetch(portalApiUrl("/portal/contact"), {
    signal,
    credentials: "omit",
  });
  const data = await parseJson(response);
  if (!response.ok) {
    throw new PortalApiError(response.status, portalErrorMessage(data, "Unable to load contact details."));
  }
  return data as PortalContactResponse;
}

export async function fetchPortalJobs(slug: string, group: "active" | "completed", signal?: AbortSignal) {
  return portalRequest<PortalJobsResponse>(
    `/portal/${encodeURIComponent(slug)}/jobs?group=${group}&page=1`,
    { signal },
  );
}

export async function fetchPortalJob(slug: string, jobId: string, signal?: AbortSignal) {
  return portalRequest<PortalJobDetail>(`/portal/${encodeURIComponent(slug)}/jobs/${encodeURIComponent(jobId)}`, {
    signal,
  });
}
