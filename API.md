# Portfolio API — `/api/v1`

REST API backing the portfolio site. Built on Next.js Route Handlers with a
layered architecture (route → service → repository → SQLite) and a uniform
response envelope.

- **Base URL:** `/api/v1`
- **Content type:** `application/json`
- **Auth:** public `GET`s need nothing; all writes need the admin cookie (see
  [Authentication](#authentication)).

## Response envelope

Success:

```json
{ "success": true, "data": { ... } }
```

Success (list endpoints add `meta`):

```json
{ "success": true, "data": [ ... ], "meta": { "page": 1, "limit": 10, "total": 42, "totalPages": 5, "hasNext": true, "hasPrev": false } }
```

Error:

```json
{ "success": false, "error": "Human-readable message", "code": "ERROR_CODE", "details": { "field": "why" } }
```

`details` is present only for validation failures.

### Status codes & error codes

| Status | Code                  | Meaning                                      |
| ------ | --------------------- | -------------------------------------------- |
| 200    | —                     | OK                                           |
| 201    | —                     | Created                                      |
| 400    | `INVALID_PAGINATION`  | `page`/`limit`/`sort`/`order` out of range   |
| 400    | `INVALID_FILTER`      | A filter value is malformed                  |
| 400    | `VALIDATION_ERROR`    | Malformed JSON body / bad id segment         |
| 401    | `UNAUTHORIZED`        | Missing/invalid admin token on a write       |
| 404    | `NOT_FOUND`           | Item does not exist                          |
| 422    | `VALIDATION_ERROR`    | Request body failed field validation         |
| 500    | `INTERNAL_ERROR`      | Unexpected server error (details never leak) |

### Common list query parameters

| Param   | Type            | Default      | Constraints           | Description             |
| ------- | --------------- | ------------ | --------------------- | ----------------------- |
| `page`  | integer         | `1`          | min 1                 | Page number (1-indexed) |
| `limit` | integer         | `10`         | 1–50                  | Items per page          |
| `sort`  | string          | per-entity   | allowlist per entity  | Field to sort by        |
| `order` | `asc` \| `desc` | `desc`       | —                     | Sort direction          |

Invalid `page`/`limit`/`sort`/`order` → `400 INVALID_PAGINATION`.

---

## Table of contents

- [Authentication](#authentication)
  - [POST /auth/login](#post-apiv1authlogin)
  - [POST /auth/logout](#post-apiv1authlogout)
- [Profile](#profile) (singleton)
- [About](#about) (singleton)
- [Contact](#contact) (singleton)
- [Settings](#settings) (singleton)
- [Skills](#skills) (collection)
- [Experience](#experience) (collection)
- [Messages](#messages) (collection)
- [Entities not present](#entities-not-present)

---

## Authentication

A single admin account (configured via env vars) may perform writes. Login sets
an `HttpOnly`, `SameSite=Strict`, `Secure` (in production) cookie named
`admin_token` holding a signed JWT (7-day expiry). The cookie is sent
automatically by the browser; for `curl` use a cookie jar (`-c`/`-b`).

Write requests (`POST`/`PUT`/`PATCH`/`DELETE`) without a valid token receive
`401 UNAUTHORIZED` — enforced both in `proxy.ts` and in each handler.

### POST /api/v1/auth/login

Authenticate and receive the admin cookie. **Auth:** Public.

**Request body:**

```ts
{
  email: string,    // required
  password: string  // required
}
```

**Response 200:**

```json
{ "success": true, "data": { "authenticated": true } }
```

Sets `Set-Cookie: admin_token=…`.

**Errors:** `401 UNAUTHORIZED` (bad credentials), `422 VALIDATION_ERROR` (missing fields).

### POST /api/v1/auth/logout

Clear the admin cookie. **Auth:** Public (no-op if not logged in).

**Response 200:** `{ "success": true, "data": { "authenticated": false } }`

---

## Profile

The home-page hero (singleton). `data` carries `id`, `createdAt`, `updatedAt`
plus the fields below.

### GET /api/v1/profile

One profile object. **Auth:** Public.

**Response 200:**

```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "Saeed",
    "lastName": "Panahi",
    "title": "Front-end Developer",
    "intro": "…",
    "tagline": ["…"],
    "roleChips": [{ "label": "…", "dotColor": "#c084fc", "isCompany": false }],
    "ctaButtons": [{ "label": "Projects", "href": "#projects", "variant": "filled", "icon": "folder" }],
    "socialLinks": [{ "label": "GitHub", "href": "…", "icon": "github" }],
    "stats": [{ "value": "7+", "label": "Years" }],
    "createdAt": "…",
    "updatedAt": "…"
  }
}
```

### PUT /api/v1/profile

Full update. **Auth:** Admin only.

**Request body:**

```ts
{
  name: string,            // required
  lastName: string,        // required
  title: string,           // required
  intro: string,           // required
  tagline: string[],       // required, min 1
  roleChips: { label: string, dotColor?: string, isCompany?: boolean }[],
  ctaButtons: { label: string, href: string, variant: "filled" | "outline", icon?: string }[],
  socialLinks: { label: string, href: string, icon: string }[],
  stats: { value: string, label: string }[]
}
```

**Response 200:** the updated profile. **Errors:** `401`, `422`.

---

## About

About page (singleton).

### GET /api/v1/about

**Auth:** Public.

```json
{
  "success": true,
  "data": {
    "id": 1,
    "bio": "…",
    "location": "Shiraz, Iran",
    "availabilityStatus": "…",
    "currentFocus": [{ "emoji": "⚡", "title": "…", "description": "…" }],
    "education": [{ "institution": "…", "degree": "…", "period": "…" }],
    "cvUrl": "/Saeed_Panahi_Resume.pdf",
    "createdAt": "…", "updatedAt": "…"
  }
}
```

### PUT /api/v1/about

Full update. **Auth:** Admin only.

```ts
{
  bio: string,                  // required
  location: string,            // required
  availabilityStatus: string,  // required
  currentFocus: { emoji: string, title: string, description: string }[],
  education: { institution: string, degree: string, period: string }[],
  cvUrl: string                // required
}
```

**Errors:** `401`, `422`.

---

## Contact

Contact info (singleton).

### GET /api/v1/contact

**Auth:** Public.

```json
{
  "success": true,
  "data": {
    "id": 1,
    "email": "panahi.projects@gmail.com",
    "location": "Tehran, Iran",
    "timezone": "GMT+3:30 (IRST)",
    "socialLinks": [{ "label": "GitHub", "href": "…", "icon": "github", "handle": "@panahi-projects" }],
    "createdAt": "…", "updatedAt": "…"
  }
}
```

### PUT /api/v1/contact

Full update. **Auth:** Admin only.

```ts
{
  email: string,    // required, valid email
  location: string, // required
  timezone: string, // required
  socialLinks: { label: string, href: string, icon: string, handle?: string }[]
}
```

**Errors:** `401`, `422`.

---

## Settings

Site settings (singleton).

### GET /api/v1/settings

**Auth:** Public.

```json
{
  "success": true,
  "data": {
    "id": 1,
    "metaTitle": "Saeed's Portfolio",
    "metaDescription": "Saeed Panahi — Front-end Developer",
    "defaultTheme": "default-dark",
    "createdAt": "…", "updatedAt": "…"
  }
}
```

### PUT /api/v1/settings

Full update. **Auth:** Admin only.

```ts
{
  metaTitle: string,        // required
  metaDescription: string,  // required
  defaultTheme: string      // required
}
```

**Errors:** `401`, `422`.

---

## Skills

Collection. Each skill: `{ id, name, icon, proficiency, category, sortOrder, createdAt, updatedAt }`.

**Sortable columns:** `sort_order` (default), `name`, `proficiency`, `created_at`.

### GET /api/v1/skills

Paginated list. **Auth:** Public.

**Query params:** the [common list params](#common-list-query-parameters) plus:

| Param      | Type   | Description                       |
| ---------- | ------ | --------------------------------- |
| `category` | string | Filter to one category (exact)    |

Example: `GET /api/v1/skills?category=Languages&sort=proficiency&order=desc`

**Response 200:** `{ success, data: Skill[], meta }`.

### POST /api/v1/skills

Create. **Auth:** Admin only.

```ts
{
  name: string,         // required
  icon: string,         // required
  proficiency: number,  // required, integer 0–100
  category: string,     // required
  sortOrder?: number    // optional, integer ≥ 0 (default 0)
}
```

**Response 201:** the created skill. **Errors:** `401`, `422`.

### GET /api/v1/skills/[id]

Single skill. **Auth:** Public. **Errors:** `400` (bad id), `404`.

### PUT /api/v1/skills/[id]

Full update (same body as POST). **Auth:** Admin only. **Errors:** `400`, `401`, `404`, `422`.

### DELETE /api/v1/skills/[id]

Delete. **Auth:** Admin only. **Response 200:** `{ success: true, data: null }`. **Errors:** `400`, `401`, `404`.

---

## Experience

Collection. Each entry: `{ id, company, role, startDate, endDate, location, current, achievements, techStack, sortOrder, createdAt, updatedAt }`.

**Sortable columns:** `sort_order` (default), `start_date`, `company`, `created_at`.

### GET /api/v1/experience

Paginated list. **Auth:** Public.

**Query params:** the [common list params](#common-list-query-parameters) plus:

| Param     | Type            | Description                          |
| --------- | --------------- | ------------------------------------ |
| `current` | `true`\|`false` | Filter by current-role flag          |
| `company` | string          | Filter by company (exact)            |

Example: `GET /api/v1/experience?current=true`

**Response 200:** `{ success, data: Experience[], meta }`. Malformed `current` → `400 INVALID_FILTER`.

### POST /api/v1/experience

Create. **Auth:** Admin only.

```ts
{
  company: string,        // required
  role: string,           // required
  startDate: string,      // required, "YYYY-MM" or "YYYY-MM-DD"
  endDate?: string | null, // optional, same format or null (= current)
  location: string,       // required
  current: boolean,       // required
  achievements: string[], // required
  techStack: string[],    // required
  sortOrder?: number      // optional, integer ≥ 0 (default 0)
}
```

**Response 201:** the created entry. **Errors:** `401`, `422`.

### GET /api/v1/experience/[id]

Single entry. **Auth:** Public. **Errors:** `400`, `404`.

### PUT /api/v1/experience/[id]

Full update (same body as POST). **Auth:** Admin only. **Errors:** `400`, `401`, `404`, `422`.

### DELETE /api/v1/experience/[id]

Delete. **Auth:** Admin only. **Response 200:** `{ success: true, data: null }`. **Errors:** `400`, `401`, `404`.

---

## Messages

Contact-form submissions. Each: `{ id, name, email, subject, message, createdAt, updatedAt }`.

**Sortable columns:** `created_at` (default), `name`, `email`.

### POST /api/v1/messages

Submit a contact message. **Auth:** Public (the only public write).

```ts
{
  name: string,      // required
  email: string,     // required, valid email
  subject?: string,  // optional
  message: string    // required
}
```

**Response 201:** `{ "success": true, "data": { "id": 12 } }`. **Errors:** `422`.

### GET /api/v1/messages

Paginated list of submissions. **Auth:** Admin only.

**Query params:** the [common list params](#common-list-query-parameters).

**Response 200:** `{ success, data: Message[], meta }`. **Errors:** `401`, `400`.

### DELETE /api/v1/messages/[id]

Delete a message. **Auth:** Admin only. **Response 200:** `{ success: true, data: null }`. **Errors:** `400`, `401`, `404`.

---

## Entities not present

The frontend in this codebase has **no "Projects" entity** (no projects mock,
type, or view — the home CTA only anchors to `#projects`). Per the "one
endpoint per entity actually found" rule, no `/projects` routes (and therefore
no `/projects/featured` or `/projects/[id]/pin`) are implemented. Adding them
later is a drop-in: create a `projects` table + migration, a
`ProjectsRepository` implementing `IRepository`, a service, a mapper, and the
route files — no changes to existing layers.

## Notes

- **Sanitization:** all free-text fields are trimmed and HTML/script-stripped
  before storage (e.g. `<script>…</script>Dev` is stored as `Dev`).
- **Error safety:** DB errors are caught and returned as a generic
  `500 INTERNAL_ERROR`; raw SQL/stack traces are never exposed.
- **No rate limiting** is applied to the public `POST /messages` endpoint in
  this stage.
