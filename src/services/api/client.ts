/**
 * Internal API client used by the page service layer (server components).
 *
 * Calls the app's own `/api/v1/*` routes with an absolute URL (required when
 * fetching from a Server Component). Responses use the standard
 * `{ success, data }` envelope; this unwraps `data` or throws on failure.
 *
 * Data is cached for `revalidate` seconds (default 60) so the DB isn't hit on
 * every request while still staying reasonably fresh.
 */
const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000";

interface Envelope<T> {
  success: boolean;
  data?: T;
  error?: string;
}

export async function apiGet<T>(path: string, revalidate = 60): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    next: { revalidate },
    headers: { Accept: "application/json" },
  });

  let json: Envelope<T> | null = null;
  try {
    json = (await res.json()) as Envelope<T>;
  } catch {
    /* fall through to the error below */
  }

  if (!res.ok || !json?.success || json.data === undefined) {
    throw new Error(
      json?.error ?? `API request failed (${res.status}) for ${path}`
    );
  }
  return json.data;
}
