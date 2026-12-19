/** Hostname only, e.g. `myorders.hjmhinnovations.com`. Empty = no host split (local). */
export function portalHostname() {
  return normalizeHost(process.env.PORTAL_HOST ?? "");
}

export function requestHostname(hostHeader: string | null) {
  return normalizeHost(hostHeader?.split(",")[0] ?? "");
}

export function isPortalHostname(hostname: string) {
  const expected = portalHostname();
  return Boolean(expected) && normalizeHost(hostname) === expected;
}

function normalizeHost(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/\/.*$/, "")
    .split(":")[0];
}
