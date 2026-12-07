import { fail, ok, readJson, refreshCatalog } from "@/lib/api";
import { productPatch } from "@/lib/product-input";
import { slugify } from "@/lib/format";
import { adminProducts } from "@/lib/admin-data";
import { newId, store } from "@/lib/store";
import type { Product } from "@/lib/types";

export async function GET() {
  return ok(await adminProducts());
}

export async function POST(req: Request) {
  const data = productPatch(await readJson(req));
  if (!data.name) return fail("Give the product a name.");
  if (!data.categoryId) return fail("Choose a category.");

  const s = store();
  const base = slugify(String(data.slug || data.name)) || "product";
  let slug = base;
  for (let i = 2; s.products.some((p) => p.slug === slug); i++) slug = `${base}-${i}`;

  const product: Product = {
    id: newId("p"),
    name: data.name,
    categoryId: data.categoryId,
    description: "",
    images: [],
    price: 0,
    compareAtPrice: null,
    unit: "per piece",
    options: [],
    stock: 0,
    featured: false,
    active: true,
    tags: [],
    ...data,
    slug,
    updatedAt: new Date().toISOString(),
  };
  s.products.unshift(product);
  refreshCatalog();
  return ok({ id: product.id, slug }, 201);
}
