import "server-only";
import { isImageUrl, num, str } from "./api";
import type { Product } from "./types";

/** Picks and cleans only the product fields present in the request body,
 *  so the same function serves full saves and one-field quick edits. */
export function productPatch(body: Record<string, unknown>): Partial<Product> {
  const out: Partial<Product> = {};
  if ("name" in body) out.name = str(body.name, 140);
  if ("description" in body) out.description = str(body.description, 4000);
  if ("categoryId" in body) out.categoryId = str(body.categoryId, 40);
  if ("unit" in body) out.unit = str(body.unit, 40) || "per piece";
  if ("price" in body) out.price = num(body.price);
  if ("compareAtPrice" in body) {
    const v = num(body.compareAtPrice, 0);
    out.compareAtPrice = v > 0 ? v : null;
  }
  if ("stock" in body) out.stock = Math.floor(num(body.stock));
  if ("featured" in body) out.featured = Boolean(body.featured);
  if ("active" in body) out.active = Boolean(body.active);
  if ("images" in body && Array.isArray(body.images)) {
    out.images = body.images.filter(isImageUrl).slice(0, 12);
  }
  if ("tags" in body) {
    const raw = Array.isArray(body.tags) ? body.tags : String(body.tags ?? "").split(",");
    out.tags = raw.map((t) => String(t).trim().toLowerCase()).filter(Boolean).slice(0, 20);
  }
  if ("options" in body && Array.isArray(body.options)) {
    out.options = (body.options as Record<string, unknown>[])
      .map((o) => ({ label: str(o?.label, 40), price: num(o?.price) }))
      .filter((o) => o.label)
      .slice(0, 12);
  }
  // Keep the base price in step with the first option so listings stay consistent
  if (Array.isArray(out.options) && out.options.length) out.price = out.options[0].price;
  if ("slug" in body && typeof body.slug === "string" && body.slug.trim()) out.slug = body.slug;
  return out;
}
