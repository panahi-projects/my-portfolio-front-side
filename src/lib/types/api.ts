/**
 * Shared API response-envelope types.
 *
 * Every route handler returns one of these shapes so the contract is uniform
 * across the whole `/api/v1` surface:
 *
 *   success →  { success: true, data, meta? }
 *   failure →  { success: false, error, code, details? }
 */

/** Pagination metadata attached to every list response. */
export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

export interface ApiSuccess<T> {
  success: true;
  data: T;
  meta?: PaginationMeta;
}

export interface ApiError {
  success: false;
  /** Human-readable message safe to show to a consumer. */
  error: string;
  /** Stable, machine-readable error code (SCREAMING_SNAKE_CASE). */
  code: ApiErrorCode;
  /** Optional per-field validation details. */
  details?: Record<string, string>;
}

export type ApiResponse<T> = ApiSuccess<T> | ApiError;

/** Canonical set of error codes used across the API. */
export type ApiErrorCode =
  | "VALIDATION_ERROR"
  | "INVALID_PAGINATION"
  | "INVALID_FILTER"
  | "NOT_FOUND"
  | "UNAUTHORIZED"
  | "FORBIDDEN"
  | "CONFLICT"
  | "METHOD_NOT_ALLOWED"
  | "INTERNAL_ERROR";
