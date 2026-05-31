import type { NextRequest } from "next/server";
import { handleRoute, noContentOk, ok } from "@/lib/http/response";
import { requireAuth } from "@/lib/middleware/auth";
import { parseJsonBody, validate } from "@/lib/middleware/validate";
import { parseId } from "@/lib/http/params";
import { experienceUpdateSchema } from "@/lib/schemas";
import { experienceService } from "@/lib/services/experience.service";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };

/** GET /api/v1/experience/[id] — public. */
export function GET(_request: NextRequest, ctx: Ctx) {
  return handleRoute(async () => {
    const { id } = await ctx.params;
    return ok(experienceService.get(parseId(id)));
  });
}

/** PUT /api/v1/experience/[id] — admin only (full update). */
export function PUT(request: NextRequest, ctx: Ctx) {
  return handleRoute(async () => {
    requireAuth(request);
    const { id } = await ctx.params;
    const body = await parseJsonBody(request);
    const data = validate(experienceUpdateSchema, body);
    return ok(experienceService.update(parseId(id), data));
  });
}

/** DELETE /api/v1/experience/[id] — admin only. */
export function DELETE(request: NextRequest, ctx: Ctx) {
  return handleRoute(async () => {
    requireAuth(request);
    const { id } = await ctx.params;
    experienceService.remove(parseId(id));
    return noContentOk();
  });
}
