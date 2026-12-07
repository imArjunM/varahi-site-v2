import { adminCategories, adminProducts } from "@/lib/admin-data";
import { ProductsManager } from "@/components/admin/ProductsManager";

export const metadata = { title: "Products" };

export default async function ProductsPage({ searchParams }: { searchParams: Promise<{ filter?: string }> }) {
  const [{ filter }, products, categories] = await Promise.all([searchParams, adminProducts(), adminCategories()]);
  return <ProductsManager products={products} categories={categories} readOnly={false} initialFilter={filter} />;
}
