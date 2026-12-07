import "server-only";
import { unstable_cache } from "next/cache";
import { store } from "./store";
import type { Category, Product, Settings } from "./types";

export const TAGS = { catalog: "catalog", settings: "settings" } as const;

const CACHE = { revalidate: 3600 };

/* ───────────── cached public reads (from the demo store) ───────────── */

export const getCategories = unstable_cache(
  async (): Promise<Category[]> =>
    store()
      .categories.filter((c) => c.active)
      .sort((a, b) => a.order - b.order || a.name.localeCompare(b.name)),
  ["categories"],
  { ...CACHE, tags: [TAGS.catalog] },
);

export const getProducts = unstable_cache(
  async (): Promise<Product[]> =>
    store()
      .products.filter((p) => p.active)
      .sort((a, b) => Number(b.featured) - Number(a.featured) || +new Date(b.updatedAt) - +new Date(a.updatedAt)),
  ["products"],
  { ...CACHE, tags: [TAGS.catalog] },
);

export const getSettings = unstable_cache(async (): Promise<Settings> => ({ ...store().settings }), ["settings"], {
  ...CACHE,
  tags: [TAGS.settings],
});

/* ───────────── derived helpers ───────────── */

export async function getCategoryBySlug(slugValue: string) {
  return (await getCategories()).find((c) => c.slug === slugValue) ?? null;
}

export async function getProductBySlug(slugValue: string) {
  return (await getProducts()).find((p) => p.slug === slugValue) ?? null;
}

export async function getProductsByCategory(categoryId: string) {
  return (await getProducts()).filter((p) => p.categoryId === categoryId);
}
