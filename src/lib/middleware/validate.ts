/**
 * Request-body validation + input sanitization helpers.
 *
 * - `parseJsonBody` safely reads a JSON body (400 on malformed JSON).
 * - `validate` runs a Zod schema and throws a 422 listing every field that
 *   failed and why.
 * - `sanitizedString` is a Zod string that trims whitespace and strips any
 *   HTML/script tags, applied to all free-text inputs.
 */
import { z } from "zod";
import { badRequest, unprocessable } from "@/lib/http/response";

/** Remove HTML tags (incl. <script>…</script> contents) and trim. */
export function sanitizeText(input: string): string {
  return input
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/<[^>]*>/g, "")
    .trim();
}

/** A trimmed, tag-stripped string field. */
export const sanitizedString = z
  .string()
  .transform((s) => sanitizeText(s));

export async function parseJsonBody(request: Request): Promise<unknown> {
  try {
    return await request.json();
  } catch {
    throw badRequest("Request body must be valid JSON.");
  }
}

/** Validate `data` against `schema`; throw 422 with field-level details. */
export function validate<T>(schema: z.ZodType<T>, data: unknown): T {
  const result = schema.safeParse(data);
  if (!result.success) {
    const details: Record<string, string> = {};
    for (const issue of result.error.issues) {
      const key = issue.path.length ? issue.path.join(".") : "_";
      // Keep the first message per field.
      if (!details[key]) details[key] = issue.message;
    }
    throw unprocessable("One or more fields failed validation.", details);
  }
  return result.data;
}

export { z };
