import "server-only";
import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { TAGS } from "./data";

export function ok<T>(data: T, status = 200) {
  return NextResponse.json(data, { status });
}

export function fail(message: string, status = 400) {
  return NextResponse.json({ error: message }, { status });
}

export function refreshCatalog() {
  revalidateTag(TAGS.catalog);
}

export function refreshSettings() {
  revalidateTag(TAGS.settings);
}

export function str(v: unknown, max = 2000) {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

export function num(v: unknown, fallback = 0) {
  const n = typeof v === "number" ? v : parseFloat(String(v ?? ""));
  return Number.isFinite(n) && n >= 0 ? Math.round(n * 100) / 100 : fallback;
}

export async function readJson(req: Request): Promise<Record<string, unknown>> {
  try {
    const body = await req.json();
    return body && typeof body === "object" ? body : {};
  } catch {
    return {};
  }
}

/** Photo URLs the demo accepts: hosted https images, site images, or uploaded data URLs. */
export function isImageUrl(u: unknown): u is string {
  return typeof u === "string" && (/^https:\/\//.test(u) || /^\/images\//.test(u) || /^data:image\/(webp|jpeg|png|avif);base64,/.test(u));
}
