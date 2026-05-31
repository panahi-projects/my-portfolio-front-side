/**
 * Response envelope helpers + a typed exception for control flow.
 *
 * Route handlers throw `ApiException` for any expected error (validation,
 * not-found, auth, …); `handleRoute` catches it and emits the standard
 * `{ success: false, error, code }` envelope. Anything unexpected becomes a
 * safe 500 with no internal details leaked.
 */
import { NextResponse } from "next/server";
import type { ApiErrorCode, PaginationMeta } from "@/lib/types/api";

export class ApiException extends Error {
  constructor(
    public readonly status: number,
    public readonly code: ApiErrorCode,
    message: string,
    public readonly details?: Record<string, string>
  ) {
    super(message);
    this.name = "ApiException";
  }
}

// Convenience constructors for the common cases.
export const badRequest = (
  msg: string,
  code: ApiErrorCode = "VALIDATION_ERROR",
  details?: Record<string, string>
) => new ApiException(400, code, msg, details);
export const unauthorized = (msg = "Authentication required") =>
  new ApiException(401, "UNAUTHORIZED", msg);
export const forbidden = (msg = "Forbidden") =>
  new ApiException(403, "FORBIDDEN", msg);
export const notFound = (msg = "Resource not found") =>
  new ApiException(404, "NOT_FOUND", msg);
export const conflict = (msg: string) => new ApiException(409, "CONFLICT", msg);
export const unprocessable = (msg: string, details?: Record<string, string>) =>
  new ApiException(422, "VALIDATION_ERROR", msg, details);

export function ok<T>(data: T, meta?: PaginationMeta) {
  return NextResponse.json(
    meta ? { success: true, data, meta } : { success: true, data },
    { status: 200 }
  );
}

export function created<T>(data: T) {
  return NextResponse.json({ success: true, data }, { status: 201 });
}

export function noContentOk() {
  return NextResponse.json({ success: true, data: null }, { status: 200 });
}

function errorResponse(e: ApiException) {
  return NextResponse.json(
    {
      success: false,
      error: e.message,
      code: e.code,
      ...(e.details ? { details: e.details } : {}),
    },
    { status: e.status }
  );
}

/**
 * Wrap a route handler body so every error becomes a safe envelope.
 * Raw DB errors / unexpected throws never reach the consumer — they are
 * logged server-side and returned as a generic 500.
 */
export async function handleRoute(
  fn: () => Promise<NextResponse> | NextResponse
): Promise<NextResponse> {
  try {
    return await fn();
  } catch (e) {
    if (e instanceof ApiException) return errorResponse(e);
    console.error("[api] Unhandled route error:", e);
    return errorResponse(
      new ApiException(500, "INTERNAL_ERROR", "An unexpected error occurred.")
    );
  }
}
