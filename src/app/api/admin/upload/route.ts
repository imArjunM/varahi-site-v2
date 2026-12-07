import { fail, ok } from "@/lib/api";

export const runtime = "nodejs";

const MAX = 2 * 1024 * 1024; // photos are compressed in the browser first; this is a safety cap

/** Demo upload: no photo storage is connected, so the photo comes back as a
 *  data URL and lives in the demo store until the server restarts. */
export async function POST(req: Request) {
  const form = await req.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof File)) return fail("No photo received.");
  if (!/^image\/(jpeg|png|webp|avif)$/.test(file.type)) return fail("Use a JPG, PNG or WebP photo.");
  if (file.size > MAX) return fail("That photo is too large. Try a smaller one.");
  const b64 = Buffer.from(await file.arrayBuffer()).toString("base64");
  return ok({ url: `data:${file.type};base64,${b64}` }, 201);
}
