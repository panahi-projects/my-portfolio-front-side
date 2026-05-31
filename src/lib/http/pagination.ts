/**
 * Parse + strictly validate the shared list query params
 * (`page`, `limit`, `sort`, `order`). Invalid values throw a 400
 * `INVALID_PAGINATION` so list endpoints never crash on bad input.
 */
import type { PaginationOptions } from "@/lib/repositories/base.repository";
import { badRequest } from "./response";

const MAX_LIMIT = 50;

function parseIntStrict(raw: string | null, field: string): number | null {
  if (raw === null) return null;
  if (!/^-?\d+$/.test(raw.trim())) {
    throw badRequest(
      `Query param "${field}" must be an integer.`,
      "INVALID_PAGINATION"
    );
  }
  return Number.parseInt(raw, 10);
}

export interface ParsePaginationOptions {
  /** Allowlisted sort columns (SQL-safe). First entry is the default. */
  sortable: readonly string[];
}

/**
 * Returns validated PaginationOptions where `sort` is guaranteed to be one of
 * `sortable` (a real, SQL-safe column name).
 */
export function parsePagination(
  searchParams: URLSearchParams,
  { sortable }: ParsePaginationOptions
): PaginationOptions {
  const page = parseIntStrict(searchParams.get("page"), "page") ?? 1;
  const limit = parseIntStrict(searchParams.get("limit"), "limit") ?? 10;

  if (page < 1) {
    throw badRequest("Query param \"page\" must be >= 1.", "INVALID_PAGINATION");
  }
  if (limit < 1 || limit > MAX_LIMIT) {
    throw badRequest(
      `Query param "limit" must be between 1 and ${MAX_LIMIT}.`,
      "INVALID_PAGINATION"
    );
  }

  const sortParam = searchParams.get("sort");
  const sort = sortParam ?? sortable[0];
  if (!sortable.includes(sort)) {
    throw badRequest(
      `Query param "sort" must be one of: ${sortable.join(", ")}.`,
      "INVALID_PAGINATION"
    );
  }

  const orderParam = (searchParams.get("order") ?? "desc").toLowerCase();
  if (orderParam !== "asc" && orderParam !== "desc") {
    throw badRequest(
      'Query param "order" must be "asc" or "desc".',
      "INVALID_PAGINATION"
    );
  }

  return { page, limit, sort, order: orderParam };
}
