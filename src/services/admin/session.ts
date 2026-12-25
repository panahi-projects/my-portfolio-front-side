import "server-only";
import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const cookieName = "portfolio-admin";
const lifetime = 8 * 60 * 60;
const windowMs = 60_000;

type AdminState = { sessions: Map<string, number>; attempts: number; resetAt: number };
const runtime = globalThis as typeof globalThis & { portfolioAdmin?: AdminState };
const state = (runtime.portfolioAdmin ??= { sessions: new Map(), attempts: 0, resetAt: 0 });

function digest(value: string) {
  return createHash("sha256").update(value).digest();
}

export function configured() {
  return (process.env.ADMIN_PASSWORD?.trim().length ?? 0) >= 16;
}

export async function authenticated() {
  if (!configured()) return false;
  const token = (await cookies()).get(cookieName)?.value;
  if (!token) return false;
  const expiry = state.sessions.get(digest(token).toString("hex"));
  return expiry !== undefined && expiry > Date.now();
}

export async function signIn(password: unknown) {
  if (!configured()) return "disabled";
  const now = Date.now();
  if (now >= state.resetAt) {
    state.resetAt = now + windowMs;
    state.attempts = 0;
  }
  if (state.attempts >= 8) return "limited";
  state.attempts++;
  if (
    typeof password !== "string" ||
    password.length > 1024 ||
    !timingSafeEqual(digest(password), digest(process.env.ADMIN_PASSWORD!))
  )
    return "denied";

  state.attempts = 0;
  for (const [hash, expiry] of state.sessions) {
    if (expiry <= now || state.sessions.size >= 8) state.sessions.delete(hash);
  }
  const token = randomBytes(32).toString("base64url");
  state.sessions.set(digest(token).toString("hex"), now + lifetime * 1000);
  (await cookies()).set(cookieName, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/admin",
    maxAge: lifetime,
  });
  return null;
}

export async function signOut() {
  const jar = await cookies();
  const token = jar.get(cookieName)?.value;
  if (token) state.sessions.delete(digest(token).toString("hex"));
  jar.delete({ name: cookieName, path: "/admin" });
}
