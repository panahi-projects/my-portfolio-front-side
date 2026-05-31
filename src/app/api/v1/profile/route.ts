import type { NextRequest } from "next/server";
import { handleRoute, ok } from "@/lib/http/response";
import { requireAuth } from "@/lib/middleware/auth";
import { parseJsonBody, validate } from "@/lib/middleware/validate";
import { profileUpdateSchema } from "@/lib/schemas";
import { profileService } from "@/lib/services/profile.service";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** GET /api/v1/profile — public. */
export function GET() {
  return handleRoute(() => ok(profileService.get()));
}

/** PUT /api/v1/profile — admin only (full update). */
export function PUT(request: NextRequest) {
  return handleRoute(async () => {
    requireAuth(request);
    const body = await parseJsonBody(request);
    const data = validate(profileUpdateSchema, body);
    return ok(profileService.update(data));
  });
}
