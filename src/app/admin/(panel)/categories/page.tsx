import { adminCategories, adminProducts } from "@/lib/admin-data";
import { CategoriesManager } from "@/components/admin/CategoriesManager";

export const metadata = { title: "Categories" };

export default async function CategoriesPage() {
  const [categories, products] = await Promise.all([adminCategories(), adminProducts()]);
  const counts: Record<string, number> = {};
  products.forEach((p) => (counts[p.categoryId] = (counts[p.categoryId] ?? 0) + 1));
  return <CategoriesManager categories={categories} counts={counts} readOnly={false} />;
}
