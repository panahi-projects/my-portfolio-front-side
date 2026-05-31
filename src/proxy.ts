/**
 * Proxy (Next 16's renamed middleware).
 *
 * Guards the API write surface: every non-GET `/api/v1/*` request must carry a
 * valid admin JWT cookie, EXCEPT the explicitly public writes (login, logout,
 * and the public contact-form submission). Unauthenticated writes get a 401
 * JSON envelope — never a redirect.
 *
 * This is the first line of defense; each protected route handler also calls
 * `requireAuth()` for defense-in-depth.
 */
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verifyToken, ADMIN_COOKIE } from "@/lib/middleware/auth";

export const config = {
  matcher: "/api/v1/:path*",
};

const GUARDED_METHODS = new Set(["POST", "PUT", "PATCH", "DELETE"]);

/** Writes that must remain public (no admin token required). */
function isPublicWrite(method: string, pathname: string): boolean {
  const path = pathname.replace(/\/$/, ""); // tolerate trailing slash
  if (method === "POST" && path === "/api/v1/auth/login") return true;
  if (method === "POST" && path === "/api/v1/auth/logout") return true;
  if (method === "POST" && path === "/api/v1/messages") return true;
  return false;
}

export function proxy(request: NextRequest) {
  const { method } = request;
  const { pathname } = request.nextUrl;

  if (!GUARDED_METHODS.has(method) || isPublicWrite(method, pathname)) {
    return NextResponse.next();
  }

  const admin = verifyToken(request.cookies.get(ADMIN_COOKIE)?.value);
  if (!admin) {
    return NextResponse.json(
      {
        success: false,
        error: "Authentication required.",
        code: "UNAUTHORIZED",
      },
      { status: 401 }
    );
  }

  return NextResponse.next();
}
