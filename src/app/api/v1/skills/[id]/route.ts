import type { NextRequest } from "next/server";
import { handleRoute, noContentOk, ok } from "@/lib/http/response";
import { requireAuth } from "@/lib/middleware/auth";
import { parseJsonBody, validate } from "@/lib/middleware/validate";
import { parseId } from "@/lib/http/params";
import { skillUpdateSchema } from "@/lib/schemas";
import { skillsService } from "@/lib/services/skills.service";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };

/** GET /api/v1/skills/[id] — public. */
export function GET(_request: NextRequest, ctx: Ctx) {
  return handleRoute(async () => {
    const { id } = await ctx.params;
    return ok(skillsService.get(parseId(id)));
  });
}

/** PUT /api/v1/skills/[id] — admin only (full update). */
export function PUT(request: NextRequest, ctx: Ctx) {
  return handleRoute(async () => {
    requireAuth(request);
    const { id } = await ctx.params;
    const body = await parseJsonBody(request);
    const data = validate(skillUpdateSchema, body);
    return ok(skillsService.update(parseId(id), data));
  });
}

/** DELETE /api/v1/skills/[id] — admin only. */
export function DELETE(request: NextRequest, ctx: Ctx) {
  return handleRoute(async () => {
    requireAuth(request);
    const { id } = await ctx.params;
    skillsService.remove(parseId(id));
    return noContentOk();
  });
}
