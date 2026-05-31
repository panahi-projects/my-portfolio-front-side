import type { NextRequest } from "next/server";
import { created, handleRoute, ok } from "@/lib/http/response";
import { requireAuth } from "@/lib/middleware/auth";
import { parseJsonBody, validate } from "@/lib/middleware/validate";
import { parsePagination } from "@/lib/http/pagination";
import { parseBoolFilter } from "@/lib/http/params";
import { experienceCreateSchema } from "@/lib/schemas";
import {
  experienceService,
  EXPERIENCE_SORTABLE,
} from "@/lib/services/experience.service";
import type { ExperienceFilters } from "@/lib/repositories/experience.repository";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** GET /api/v1/experience — public, paginated. Filters: ?current= &company= */
export function GET(request: NextRequest) {
  return handleRoute(() => {
    const { searchParams } = new URL(request.url);
    const pagination = parsePagination(searchParams, {
      sortable: EXPERIENCE_SORTABLE,
    });
    const filters: ExperienceFilters = {};
    const current = parseBoolFilter(searchParams.get("current"), "current");
    if (current !== undefined) filters.current = current;
    const company = searchParams.get("company");
    if (company !== null) filters.company = company.trim();

    const result = experienceService.list(pagination, filters);
    return ok(result.data, result.meta);
  });
}

/** POST /api/v1/experience — admin only. */
export function POST(request: NextRequest) {
  return handleRoute(async () => {
    requireAuth(request);
    const body = await parseJsonBody(request);
    const data = validate(experienceCreateSchema, body);
    return created(experienceService.create(data));
  });
}
