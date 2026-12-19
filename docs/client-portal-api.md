**Two URLs. Do not mix them.**

**1. Account portal — host only**  
`https://myorders.hjmhinnovations.com` (set `PORTAL_HOST` to that hostname). `/` is the login. On that host, marketing pages redirect home. The main site redirects `/portal` here.

No `/track`, no `?id=`. Login with **email + password**.

- `GET /api/v1/portal/contact` — public, no auth (email/phone for the login footer)
- `POST /api/v1/portal/auth/sign-in` body `{ "email": "...", "password": "..." }` (`portalId` is optional; do not put a track id in the address bar)
- Response: `accessToken`, `refreshToken`, `expiresIn`, `client`, `access.slug`
- Then, with `Authorization: Bearer <accessToken>`:
  - `GET /api/v1/portal/:slug/jobs?group=active|completed&page=1`
  - `GET /api/v1/portal/:slug/jobs/:jobId`
- Use `access.slug` from sign-in as `:slug`
- Refresh: `POST /api/v1/portal/auth/refresh` (`credentials: include`)
- Sign out: `POST /api/v1/portal/auth/sign-out`

**2. Job share — one job, no login**  
`https://myorders.hjmhinnovations.com/track?id=<token>`

```
if path is /track AND id is set → job share
else → login
```

- Read `id` from the query string
- `GET /api/v1/portal/share/:token` — **no Authorization**
- `200` = full job payload (same shape as authenticated job detail)
- `401` = invalid/unknown link → “link invalid”, **not** the login form

**Do not** send people to `/track?id=` for the full account. That URL is **one job only**. The account is always domain + email + password.

# Client portal API

Base URL: **`API_BASE_URL`** (for example `http://127.0.0.1:3001/api/v1`). The site calls this origin directly.

All JSON bodies require `Content-Type: application/json`. Use **`credentials: 'include'`** when using cookies (legacy unlock, refresh cookie).

Errors:

```json
{ "error": { "code": "PORTAL_LOCKED", "message": "Human-readable message." } }
```

| Code | Typical HTTP |
|------|----------------|
| `INVALID_INPUT` | 400 |
| `PORTAL_LOCKED` | 401 |
| `FORBIDDEN` | 403 |
| `NOT_FOUND` | 404 |
| `CONFLICT` | 409 |
| `RATE_LIMITED` | 429 |

---

## Prerequisites

- Client has an **email** on file (unique match among clients with active portal access).
- **Portal access** is active (staff issued link + password).
- Production: set **`PORTAL_JWT_SECRET`** (at least 32 characters).

Job share links use `/track?id=<token>` and `GET /portal/share/:token`. Account login never puts that token in the address bar.

---

## Studio contact (no auth)

**`GET /portal/contact`**

No bearer token and no portal `slug`. Safe to call from the login page, error screens, or footers before sign-in.

**Response `200`**

```json
{
  "contactEmail": "string or null",
  "contactPhone": "string or null"
}
```

`contactPhone` may list several numbers in one string (comma, semicolon, pipe, or ` / ` separated).

The same shape is returned as **`contact`** on:

- `GET /portal/:slug/jobs`
- `GET /portal/:slug/jobs/:jobId`
- `GET /portal/share/:token` (job share)

Use `GET /portal/contact` when the user is not signed in yet; after sign-in, prefer `jobs.contact` or `job.contact`.

---

## Authentication (JWT)

### Sign in

**`POST /portal/auth/sign-in`**

Rate-limited (same limits as legacy unlock).

**Request**

```json
{
  "email": "client@example.com",
  "password": "portal-password"
}
```

- `portalId` is optional on the API. The account portal UI does not send it and does not put a track id in the address bar.

**Response `200`**

```json
{
  "accessToken": "<jwt>",
  "refreshToken": "<opaque-64-hex>",
  "expiresIn": 900,
  "tokenType": "Bearer",
  "client": {
    "name": "Client Name",
    "portalId": "KtUhh"
  },
  "access": {
    "slug": "KtUhh",
    "version": 1
  }
}
```

Also sets httpOnly cookie `hjmh_portal_refresh` (or `__Secure-hjmh_portal_refresh` in production) on path `/api/v1/portal/auth`.

**Access token:** JWT, HS256, **15 minutes**, claims include `sub` (clientId), `slug`, `ver` (access version).

**Refresh token:** opaque, **12 hours**, stored server-side (SHA-256 hash). Rotated on each refresh.

**Failures:** `401` invalid credentials or no portal; `400` invalid input; `429` too many attempts.

---

### Refresh tokens

**`POST /portal/auth/refresh`**

**Request** (either)

```json
{ "refreshToken": "<opaque-64-hex>" }
```

or refresh cookie from sign-in.

**Response `200`**

Same shape as sign-in (`accessToken`, `refreshToken`, `expiresIn`, `tokenType`, `client`, `access`). Previous refresh token is invalidated (rotation).

**Failures:** `401` — sign in again; `400` — missing token.

---

### Sign out

**`POST /portal/auth/sign-out`**

**Request**

```json
{ "refreshToken": "<opaque-64-hex>" }
```

or refresh cookie.

**Response:** `204`

Revokes the refresh token and clears the refresh cookie.

---

### Session (validate access token)

**`GET /portal/auth/session`**

**Headers:** `Authorization: Bearer <accessToken>`

**Response `200`**

```json
{
  "client": {
    "name": "Client Name",
    "portalId": "KtUhh",
    "email": "client@example.com"
  },
  "access": {
    "slug": "KtUhh",
    "version": 1
  }
}
```

**Failures:** `401`

---

## Job share (no auth)

**`GET /portal/share/:token`**

No `Authorization`. Used by `/track?id=<token>`. Returns **one job**, not the account.

**Response `200`** — same shape as `GET /portal/:slug/jobs/:jobId` (`reference`, `title`, `product`, `quantity`, dates, `status`, `timeline`, `statusHistory`, `publishedUpdates`, `contact`).

**Failures:** `401` invalid or unknown token → show “link invalid”, never the login form. `429` `RATE_LIMITED`.

---

## Portal data (authenticated)

After JWT sign-in, send:

```http
Authorization: Bearer <accessToken>
```

`:slug` in the path must match `client.portalId` / `access.slug` from sign-in.

### List jobs

**`GET /portal/:slug/jobs?group=active|completed&page=1`**

| Query | Default | Notes |
|-------|---------|--------|
| `group` | `active` | `active` or `completed` |
| `page` | `1` | 20 items per page |

**Response `200`**

```json
{
  "items": [
    {
      "id": "cuid",
      "reference": "HJMH-2026-…",
      "title": "Job title",
      "expectedCompletion": "ISO date or null",
      "status": "NEW | QUEUED | IN_PROGRESS | ON_HOLD | COMPLETED | DELIVERED",
      "latestMessage": "string or null",
      "lastUpdate": "ISO datetime or null",
      "latestKind": "STATUS | DELAY | READY | NOTE | null"
    }
  ],
  "total": 0,
  "page": 1,
  "pageSize": 20,
  "client": { "name": "string" },
  "contact": {
    "contactEmail": "string or null",
    "contactPhone": "string or null"
  },
  "notices": [
    {
      "deliveredAt": "ISO datetime",
      "update": {
        "id": "cuid",
        "kind": "STATUS | DELAY | READY | NOTE",
        "message": "string or null",
        "createdAt": "ISO datetime",
        "job": {
          "id": "cuid",
          "title": "string",
          "reference": "string"
        }
      }
    }
  ]
}
```

Published `status` on each job comes from the latest client-facing update, not the internal staff board.

**Failures:** `401` — sign in; `400` — invalid query.

---

### Job detail

**`GET /portal/:slug/jobs/:jobId`**

**Response `200`**

```json
{
  "id": "cuid",
  "reference": "string",
  "title": "string",
  "product": "string",
  "quantity": 1,
  "receivedAt": "ISO date",
  "expectedCompletion": "ISO date or null",
  "expectedDelivery": "ISO date or null",
  "status": "NEW | … | DELIVERED",
  "timeline": [
    { "label": "string", "state": "DONE | ACTIVE | WAITING | ON_HOLD" }
  ],
  "statusHistory": [
    {
      "status": "NEW | QUEUED | IN_PROGRESS | ON_HOLD | COMPLETED | DELIVERED",
      "at": "ISO datetime",
      "kind": "STATUS | READY"
    }
  ],
  "publishedUpdates": [
    {
      "id": "cuid",
      "kind": "STATUS | DELAY | READY | NOTE",
      "message": "string or null",
      "createdAt": "ISO datetime"
    }
  ],
  "contact": {
    "contactEmail": "string or null",
    "contactPhone": "string or null"
  }
}
```

`statusHistory` is the chronological, **client-safe** production timeline: only the six job statuses (`NEW` through `DELIVERED`) and when each step was reached. Built from internal milestones (`JOB_CREATED`, `JOB_QUEUED`, `JOB_STATUS_CHANGED`) — no staff names, machines, floor notes, or internal fields. Consecutive duplicate statuses are collapsed.

Times are ISO datetimes (`at`). `kind` is always `STATUS` on this list (READY publishes also appear in `publishedUpdates`, not duplicated here unless a status change event exists).

If there are no events yet, one entry is returned: `{ "status": "NEW", "at": "<receivedAt>", "kind": "STATUS" }`.

The top-level `status` field on the job is still the latest **published** client snapshot when staff have published updates; otherwise `NEW`. Use the **last** `statusHistory` entry for “where production is now” if you want live milestone progress.

| API status | Client milestone |
|------------|------------------|
| `NEW` | Received |
| `QUEUED` | Queued |
| `IN_PROGRESS` | Printing |
| `ON_HOLD` | Hold |
| `COMPLETED` | Ready |
| `DELIVERED` | Delivered |

Published update kinds use their own labels: `STATUS` → Update, `DELAY` → Delay, `READY` → Ready, and `NOTE` → Note.

**Failures:** `404` job not found for this client; `401` — sign in.

---

### Lock / sign out (session)

**`POST /portal/:slug/lock`**

**Headers:** `Authorization: Bearer <accessToken>` (JWT) or legacy session cookie.

**Request**

```json
{}
```

**Response:** `204`

For JWT: revokes refresh tokens for the client and clears refresh cookie. For cookie unlock: clears portal session cookie for that slug.

---

## Legacy: password unlock (cookie session)

For share links without email sign-in.

**`POST /portal/:slug/unlock`**

**Request**

```json
{ "password": "portal-password" }
```

**Response:** `204` + httpOnly portal session cookie scoped to `/api/v1/portal/:slug` (12 hours).

Job endpoints accept this cookie instead of `Authorization: Bearer`.

**Failures:** `401` wrong password or revoked access; `429` rate limit.

---

## Integration summary

| Entry | UI | API |
|-------|----|-----|
| `myorders…` / `/portal` (no `id`) | Email + password | `POST /portal/auth/sign-in` → `access.slug` (no `?id=` in the URL) |
| `myorders…/track?id=<token>` | One job, no login | `GET /portal/share/:token` |
| `/track` without `id` | Link invalid | Do not show login |
| Authenticated browsing | Bearer access token | `GET /portal/:slug/jobs`, `GET /portal/:slug/jobs/:id` |
| Token expired | Silent refresh | `POST /portal/auth/refresh` |
| Sign out | Lock portal | `POST /portal/auth/sign-out` and/or `POST /portal/:slug/lock` |

Staff endpoints (`/clients/:id/portal-access`, `/jobs/:id/client-updates`, etc.) are not part of the client portal and require a staff session.
