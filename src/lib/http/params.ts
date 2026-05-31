/** Helpers for parsing/validating route + query params. */
import { badRequest } from "./response";

/** Parse a path id segment into a positive integer (400 otherwise). */
export function parseId(raw: string): number {
  if (!/^\d+$/.test(raw)) {
    throw badRequest("Resource id must be a positive integer.", "VALIDATION_ERROR");
  }
  return Number.parseInt(raw, 10);
}

/**
 * Parse a boolean-ish filter query value: "true"/"false"/"1"/"0".
 * Returns undefined when absent; throws 400 (INVALID_FILTER) when malformed.
 */
export function parseBoolFilter(
  raw: string | null,
  field: string
): boolean | undefined {
  if (raw === null) return undefined;
  const v = raw.toLowerCase();
  if (v === "true" || v === "1") return true;
  if (v === "false" || v === "0") return false;
  throw badRequest(`Filter "${field}" must be true or false.`, "INVALID_FILTER");
}
