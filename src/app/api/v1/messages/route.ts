import type { NextRequest } from "next/server";
import { created, handleRoute, ok } from "@/lib/http/response";
import { requireAuth } from "@/lib/middleware/auth";
import { parseJsonBody, validate } from "@/lib/middleware/validate";
import { parsePagination } from "@/lib/http/pagination";
import { messageCreateSchema } from "@/lib/schemas";
import { messagesService, MESSAGES_SORTABLE } from "@/lib/services/messages.service";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** GET /api/v1/messages — admin only, paginated. */
export function GET(request: NextRequest) {
  return handleRoute(() => {
    requireAuth(request);
    const { searchParams } = new URL(request.url);
    const pagination = parsePagination(searchParams, {
      sortable: MESSAGES_SORTABLE,
    });
    const result = messagesService.list(pagination);
    return ok(result.data, result.meta);
  });
}

/**
 * POST /api/v1/messages — PUBLIC (contact-form submission).
 * Exempted from the admin guard in proxy.ts.
 */
export function POST(request: NextRequest) {
  return handleRoute(async () => {
    const body = await parseJsonBody(request);
    const data = validate(messageCreateSchema, body);
    const message = messagesService.create({
      name: data.name,
      email: data.email,
      subject: data.subject ?? null,
      message: data.message,
    });
    return created({ id: message.id });
  });
}
