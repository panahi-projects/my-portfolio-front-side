/**
 * Admin authentication helpers.
 *
 * Auth exists solely to protect write endpoints — there is no admin UI in this
 * stage. A successful login issues a signed JWT stored in an HttpOnly,
 * SameSite=Strict, Secure cookie named `admin_token`.
 *
 * Required env vars (see .env.example):
 *   ADMIN_EMAIL, ADMIN_PASSWORD_HASH (bcrypt), JWT_SECRET
 */
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { unauthorized } from "@/lib/http/response";

export const ADMIN_COOKIE = "admin_token";
const TOKEN_TTL = "7d";

export interface AdminTokenPayload {
  sub: string; // admin email
  role: "admin";
}

function getSecret(): string {
  const secret = process.env.JWT_SECRET;
  if (!secret || secret.length < 16) {
    throw new Error(
      "JWT_SECRET is not set (or too short). Define it in .env.local."
    );
  }
  return secret;
}

export function signToken(payload: AdminTokenPayload): string {
  return jwt.sign(payload, getSecret(), { expiresIn: TOKEN_TTL });
}

/** Verify a raw JWT string; returns the payload or null if invalid/expired. */
export function verifyToken(token: string | undefined): AdminTokenPayload | null {
  if (!token) return null;
  try {
    const decoded = jwt.verify(token, getSecret());
    if (
      typeof decoded === "object" &&
      decoded !== null &&
      (decoded as AdminTokenPayload).role === "admin"
    ) {
      return decoded as AdminTokenPayload;
    }
    return null;
  } catch {
    return null;
  }
}

/** Validate admin login credentials against the configured env vars. */
export async function verifyCredentials(
  email: string,
  password: string
): Promise<boolean> {
  const adminEmail = process.env.ADMIN_EMAIL;
  const passwordHash = process.env.ADMIN_PASSWORD_HASH;
  if (!adminEmail || !passwordHash) {
    throw new Error(
      "ADMIN_EMAIL / ADMIN_PASSWORD_HASH are not configured in the environment."
    );
  }
  if (email.toLowerCase().trim() !== adminEmail.toLowerCase().trim()) {
    // Still run a bcrypt compare to keep timing roughly constant.
    await bcrypt.compare(password, passwordHash);
    return false;
  }
  return bcrypt.compare(password, passwordHash);
}

/** Cookie attributes shared by login (set) and logout (clear). */
export function adminCookieOptions(maxAge: number) {
  return {
    httpOnly: true,
    sameSite: "strict" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge,
  };
}

interface CookieReader {
  cookies: { get(name: string): { value: string } | undefined };
}

/**
 * Read + validate the admin cookie from a NextRequest-like object.
 * Returns the payload or null.
 */
export function getAdmin(request: CookieReader): AdminTokenPayload | null {
  return verifyToken(request.cookies.get(ADMIN_COOKIE)?.value);
}

/**
 * Authoritative guard for protected route handlers — call at the top of every
 * POST/PUT/PATCH/DELETE handler. Throws 401 when no valid admin token present.
 */
export function requireAuth(request: CookieReader): AdminTokenPayload {
  const admin = getAdmin(request);
  if (!admin) throw unauthorized();
  return admin;
}
