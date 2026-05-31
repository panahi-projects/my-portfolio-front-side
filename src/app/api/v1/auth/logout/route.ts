import { handleRoute, ok } from "@/lib/http/response";
import { ADMIN_COOKIE, adminCookieOptions } from "@/lib/middleware/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * POST /api/v1/auth/logout — PUBLIC (clears the admin cookie).
 */
export function POST() {
  return handleRoute(() => {
    const response = ok({ authenticated: false });
    // Expire the cookie immediately.
    response.cookies.set(ADMIN_COOKIE, "", adminCookieOptions(0));
    return response;
  });
}
