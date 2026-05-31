import type { NextRequest } from "next/server";
import { created, handleRoute, ok } from "@/lib/http/response";
import { requireAuth } from "@/lib/middleware/auth";
import { parseJsonBody, validate } from "@/lib/middleware/validate";
import { parsePagination } from "@/lib/http/pagination";
import { skillCreateSchema } from "@/lib/schemas";
import { skillsService, SKILLS_SORTABLE } from "@/lib/services/skills.service";
import type { SkillFilters } from "@/lib/repositories/skills.repository";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** GET /api/v1/skills — public, paginated. Filter: ?category= */
export function GET(request: NextRequest) {
  return handleRoute(() => {
    const { searchParams } = new URL(request.url);
    const pagination = parsePagination(searchParams, { sortable: SKILLS_SORTABLE });
    const filters: SkillFilters = {};
    const category = searchParams.get("category");
    if (category !== null) filters.category = category.trim();

    const result = skillsService.list(pagination, filters);
    return ok(result.data, result.meta);
  });
}

/** POST /api/v1/skills — admin only. */
export function POST(request: NextRequest) {
  return handleRoute(async () => {
    requireAuth(request);
    const body = await parseJsonBody(request);
    const data = validate(skillCreateSchema, body);
    return created(skillsService.create(data));
  });
}
