import { fail, isImageUrl, num, ok, readJson, refreshCatalog, str } from "@/lib/api";
import { store } from "@/lib/store";

type Ctx = { params: Promise<{ id: string }> };

export async function PATCH(req: Request, { params }: Ctx) {
  const { id } = await params;
  const c = store().categories.find((x) => x.id === id);
  if (!c) return fail("Category not found.", 404);
  const body = await readJson(req);
  if ("name" in body) {
    const name = str(body.name, 80);
    if (!name) return fail("Give the category a name.");
    c.name = name;
  }
  if ("description" in body) c.description = str(body.description, 600);
  if ("image" in body) c.image = isImageUrl(body.image) ? body.image : "";
  if ("order" in body) c.order = num(body.order);
  if ("active" in body) c.active = Boolean(body.active);
  refreshCatalog();
  return ok({ ok: true });
}

export async function DELETE(_req: Request, { params }: Ctx) {
  const { id } = await params;
  const s = store();
  const inUse = s.products.filter((p) => p.categoryId === id).length;
  if (inUse) return fail(`Move or delete the ${inUse} product${inUse === 1 ? "" : "s"} in this category first.`, 409);
  s.categories = s.categories.filter((c) => c.id !== id);
  refreshCatalog();
  return ok({ ok: true });
}
