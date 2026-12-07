import { adminCategories } from "@/lib/admin-data";
import { ProductForm } from "@/components/admin/ProductForm";

export const metadata = { title: "New product" };

export default async function NewProductPage() {
  return <ProductForm product={null} categories={await adminCategories()} readOnly={false} />;
}
