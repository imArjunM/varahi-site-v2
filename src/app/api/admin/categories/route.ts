import { fail, isImageUrl, num, ok, readJson, refreshCatalog, str } from "@/lib/api";
import { slugify } from "@/lib/format";
import { newId, store } from "@/lib/store";

export async function POST(req: Request) {
  const body = await readJson(req);
  const name = str(body.name, 80);
  if (!name) return fail("Give the category a name.");
  const s = store();
  const base = slugify(name) || "category";
  let slug = base;
  for (let i = 2; s.categories.some((c) => c.slug === slug); i++) slug = `${base}-${i}`;
  const id = newId("c");
  s.categories.push({
    id,
    name,
    slug,
    description: str(body.description, 600),
    image: isImageUrl(body.image) ? body.image : "",
    order: "order" in body ? num(body.order) : s.categories.length + 1,
    active: body.active !== false,
  });
  refreshCatalog();
  return ok({ id, slug }, 201);
}
