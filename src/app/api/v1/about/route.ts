import type { NextRequest } from "next/server";
import { handleRoute, ok } from "@/lib/http/response";
import { requireAuth } from "@/lib/middleware/auth";
import { parseJsonBody, validate } from "@/lib/middleware/validate";
import { aboutUpdateSchema } from "@/lib/schemas";
import { aboutService } from "@/lib/services/about.service";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** GET /api/v1/about — public. */
export function GET() {
  return handleRoute(() => ok(aboutService.get()));
}

/** PUT /api/v1/about — admin only (full update). */
export function PUT(request: NextRequest) {
  return handleRoute(async () => {
    requireAuth(request);
    const body = await parseJsonBody(request);
    const data = validate(aboutUpdateSchema, body);
    return ok(aboutService.update(data));
  });
}
