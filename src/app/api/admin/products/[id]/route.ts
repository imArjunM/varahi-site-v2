import { fail, ok, readJson, refreshCatalog } from "@/lib/api";
import { productPatch } from "@/lib/product-input";
import { slugify } from "@/lib/format";
import { store } from "@/lib/store";

type Ctx = { params: Promise<{ id: string }> };

export async function PATCH(req: Request, { params }: Ctx) {
  const { id } = await params;
  const s = store();
  const product = s.products.find((p) => p.id === id);
  if (!product) return fail("Product not found.", 404);

  const data = productPatch(await readJson(req));
  if ("name" in data && !data.name) return fail("Give the product a name.");
  if (data.slug) {
    data.slug = slugify(String(data.slug));
    if (s.products.some((p) => p.slug === data.slug && p.id !== id)) return fail("Another product already uses that web address.");
  }
  Object.assign(product, data, { updatedAt: new Date().toISOString() });
  refreshCatalog();
  return ok(product);
}

export async function DELETE(_req: Request, { params }: Ctx) {
  const { id } = await params;
  const s = store();
  s.products = s.products.filter((p) => p.id !== id);
  refreshCatalog();
  return ok({ ok: true });
}
