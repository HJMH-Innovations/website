import { createHmac, timingSafeEqual } from "node:crypto";
import { isPortalSlug } from "@/lib/portal-view";

export const PORTAL_COOKIE = "hjmh_portal";

export type PortalSession =
  | { status: "ok"; slug: string; expiresAt: number }
  | { status: "expired"; slug: string }
  | { status: "none" };

function secret() {
  return process.env.PORTAL_SESSION_SECRET ?? "hjmh-portal-session-v1";
}

export function signPortalSession(slug: string, expiresAt: number) {
  const body = `${slug}.${expiresAt}`;
  const mac = createHmac("sha256", secret()).update(body).digest("base64url");
  return `${body}.${mac}`;
}

export function parsePortalSession(token: string | undefined, now: number): PortalSession {
  if (!token) return { status: "none" };
  const parts = token.split(".");
  if (parts.length !== 3) return { status: "none" };
  const [slug, expText, mac] = parts;
  if (!slug || !expText || !mac || !isPortalSlug(slug)) return { status: "none" };
  const expiresAt = Number(expText);
  if (!Number.isSafeInteger(expiresAt)) return { status: "none" };
  const expected = createHmac("sha256", secret()).update(`${slug}.${expText}`).digest("base64url");
  const left = Buffer.from(mac);
  const right = Buffer.from(expected);
  if (left.length !== right.length || !timingSafeEqual(left, right)) return { status: "none" };
  if (now >= expiresAt) return { status: "expired", slug };
  return { status: "ok", slug, expiresAt };
}

export function portalCookieOptions(maxAge: number) {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge,
  };
}
