import { SignJWT, jwtVerify } from "jose";

export const SESSION_COOKIE = "vf_admin";
const MAX_AGE = 60 * 60 * 24 * 14; // 14 days

/** Demo build: a built-in secret is used when AUTH_SECRET isn't set, so the
 *  site deploys with zero configuration. Set AUTH_SECRET to override it. */
const DEMO_SECRET = "varahi-flowers-demo-review-build-secret";

function secret() {
  const s = process.env.AUTH_SECRET && process.env.AUTH_SECRET.length >= 16 ? process.env.AUTH_SECRET : DEMO_SECRET;
  return new TextEncoder().encode(s);
}

export async function createSession(email: string) {
  return new SignJWT({ sub: email, role: "admin" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${MAX_AGE}s`)
    .sign(secret());
}

export async function verifySession(token: string | undefined) {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret());
    return payload.role === "admin" ? payload : null;
  } catch {
    return null;
  }
}

export const sessionCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
  maxAge: MAX_AGE,
};

/** Constant-time string comparison (works in Edge and Node). */
export function safeEqual(a: string, b: string) {
  const enc = new TextEncoder();
  const x = enc.encode(a);
  const y = enc.encode(b);
  let diff = x.length ^ y.length;
  const len = Math.max(x.length, y.length);
  for (let i = 0; i < len; i++) diff |= (x[i] ?? 0) ^ (y[i] ?? 0);
  return diff === 0;
}
