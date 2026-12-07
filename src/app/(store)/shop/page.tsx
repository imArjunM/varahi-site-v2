import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopBrowser } from "@/components/store/ShopBrowser";
import { ProductCard } from "@/components/store/ProductCard";
import { JsonLd } from "@/components/JsonLd";
import { getCategories, getProducts, getSettings } from "@/lib/data";
import { siteUrl } from "@/lib/format";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings();
  const where = s.city ? ` in ${s.city}` : "";
  return {
    title: `Pooja flowers, garlands & bouquets${where}`,
    description: `See today's prices for pooja flowers, garlands, wedding malai, bouquets, event decoration, jasmine strings and loose flowers${where}. Add to cart and order on WhatsApp.`,
    alternates: { canonical: "/shop" },
  };
}

export default async function ShopPage() {
  const [products, categories] = await Promise.all([getProducts(), getCategories()]);
  const url = siteUrl();

  return (
    <div className="container-page pt-6">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: products.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${url}/product/${p.slug}`, name: p.name })),
        }}
      />
      <h1 className="font-display text-3xl text-leaf sm:text-4xl">Shop all flowers</h1>
      <p className="mt-1 text-[15px] text-muted">Today&apos;s prices. Final amount is confirmed on WhatsApp.</p>
      <Suspense
        fallback={
          <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        }
      >
        <ShopBrowser products={products} categories={categories} />
      </Suspense>
    </div>
  );
}
