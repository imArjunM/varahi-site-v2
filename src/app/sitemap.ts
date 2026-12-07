import type { MetadataRoute } from "next";
import { getCategories, getProducts } from "@/lib/data";
import { siteUrl } from "@/lib/format";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const url = siteUrl();
  const [categories, products] = await Promise.all([getCategories(), getProducts()]);
  const now = new Date();
  return [
    { url, lastModified: now, changeFrequency: "daily", priority: 1 },
    { url: `${url}/shop`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    ...categories.map((c) => ({ url: `${url}/category/${c.slug}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.8 })),
    ...products.map((p) => ({
      url: `${url}/product/${p.slug}`,
      lastModified: new Date(p.updatedAt),
      changeFrequency: "weekly" as const,
      priority: 0.7,
      images: p.images.slice(0, 3),
    })),
  ];
}
