/**
 * Base repository contracts.
 *
 * Every concrete repository implements one of these interfaces against a
 * specific datastore (today: SQLite via better-sqlite3). The service layer
 * depends ONLY on these interfaces, never on `better-sqlite3` directly — so
 * swapping to Postgres/Mongo later means writing a new repository class and
 * nothing else.
 */

export interface PaginationOptions {
  /** 1-indexed page number. */
  page: number;
  /** Items per page. */
  limit: number;
  /** Column to sort by (already validated against an allowlist). */
  sort: string;
  /** Sort direction. */
  order: "asc" | "desc";
}

export interface PaginatedResult<T> {
  data: T[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

/** Build the pagination `meta` block from a total count. */
export function buildPaginationMeta(
  total: number,
  page: number,
  limit: number
): PaginatedResult<unknown>["meta"] {
  const totalPages = limit > 0 ? Math.ceil(total / limit) : 0;
  return {
    page,
    limit,
    total,
    totalPages,
    hasNext: page < totalPages,
    hasPrev: page > 1,
  };
}

/** CRUD contract for collection-style entities (skills, experience, messages). */
export interface IRepository<T, CreateDTO, UpdateDTO> {
  findAll(
    pagination: PaginationOptions,
    filters?: Record<string, unknown>
  ): PaginatedResult<T>;
  findById(id: number): T | null;
  create(data: CreateDTO): T;
  update(id: number, data: UpdateDTO): T | null;
  delete(id: number): boolean;
}

/** Contract for singleton entities (profile, about, contact, settings). */
export interface ISingletonRepository<T, UpdateDTO> {
  get(): T;
  update(data: UpdateDTO): T;
}
