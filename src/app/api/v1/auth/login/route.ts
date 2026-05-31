import type { NextRequest } from "next/server";
import { handleRoute, unauthorized } from "@/lib/http/response";
import { parseJsonBody, validate } from "@/lib/middleware/validate";
import { loginSchema } from "@/lib/schemas";
import {
  ADMIN_COOKIE,
  adminCookieOptions,
  signToken,
  verifyCredentials,
} from "@/lib/middleware/auth";
import { ok } from "@/lib/http/response";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const SEVEN_DAYS = 60 * 60 * 24 * 7;

/**
 * POST /api/v1/auth/login — PUBLIC.
 * Validates credentials and sets the HttpOnly admin_token cookie.
 */
export function POST(request: NextRequest) {
  return handleRoute(async () => {
    const body = await parseJsonBody(request);
    const { email, password } = validate(loginSchema, body);

    const valid = await verifyCredentials(email, password);
    if (!valid) throw unauthorized("Invalid email or password.");

    const token = signToken({ sub: email.toLowerCase().trim(), role: "admin" });
    const response = ok({ authenticated: true });
    response.cookies.set(ADMIN_COOKIE, token, adminCookieOptions(SEVEN_DAYS));
    return response;
  });
}
