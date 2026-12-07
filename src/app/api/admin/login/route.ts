import { cookies } from "next/headers";
import { createSession, safeEqual, SESSION_COOKIE, sessionCookieOptions } from "@/lib/auth";
import { fail, ok, readJson, str } from "@/lib/api";
import { DEMO_LOGIN } from "@/lib/demo";

export async function POST(req: Request) {
  const body = await readJson(req);
  const email = str(body.email, 200).toLowerCase();
  const password = str(body.password, 200);
  // Demo credentials from mock-data.ts (can be overridden with env vars)
  const expectEmail = (process.env.ADMIN_EMAIL || DEMO_LOGIN.email).toLowerCase();
  const expectPass = process.env.ADMIN_PASSWORD || DEMO_LOGIN.password;

  const good = safeEqual(email, expectEmail) && safeEqual(password, expectPass);
  if (!good) {
    await new Promise((r) => setTimeout(r, 500));
    return fail("That email and password don't match. Use the demo login shown below the form.", 401);
  }
  const token = await createSession(email);
  (await cookies()).set(SESSION_COOKIE, token, sessionCookieOptions);
  return ok({ ok: true });
}
