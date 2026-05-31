import type { NextRequest } from "next/server";
import { handleRoute, ok } from "@/lib/http/response";
import { requireAuth } from "@/lib/middleware/auth";
import { parseJsonBody, validate } from "@/lib/middleware/validate";
import { contactUpdateSchema } from "@/lib/schemas";
import { contactService } from "@/lib/services/contact.service";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** GET /api/v1/contact — public. */
export function GET() {
  return handleRoute(() => ok(contactService.get()));
}

/** PUT /api/v1/contact — admin only (full update). */
export function PUT(request: NextRequest) {
  return handleRoute(async () => {
    requireAuth(request);
    const body = await parseJsonBody(request);
    const data = validate(contactUpdateSchema, body);
    return ok(contactService.update(data));
  });
}
