import type { NextRequest } from "next/server";
import { handleRoute, noContentOk } from "@/lib/http/response";
import { requireAuth } from "@/lib/middleware/auth";
import { parseId } from "@/lib/http/params";
import { messagesService } from "@/lib/services/messages.service";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };

/** DELETE /api/v1/messages/[id] — admin only. */
export function DELETE(request: NextRequest, ctx: Ctx) {
  return handleRoute(async () => {
    requireAuth(request);
    const { id } = await ctx.params;
    messagesService.remove(parseId(id));
    return noContentOk();
  });
}
