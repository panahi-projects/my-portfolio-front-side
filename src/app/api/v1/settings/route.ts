import type { NextRequest } from "next/server";
import { handleRoute, ok } from "@/lib/http/response";
import { requireAuth } from "@/lib/middleware/auth";
import { parseJsonBody, validate } from "@/lib/middleware/validate";
import { settingsUpdateSchema } from "@/lib/schemas";
import { settingsService } from "@/lib/services/settings.service";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** GET /api/v1/settings — public. */
export function GET() {
  return handleRoute(() => ok(settingsService.get()));
}

/** PUT /api/v1/settings — admin only (full update). */
export function PUT(request: NextRequest) {
  return handleRoute(async () => {
    requireAuth(request);
    const body = await parseJsonBody(request);
    const data = validate(settingsUpdateSchema, body);
    return ok(settingsService.update(data));
  });
}
