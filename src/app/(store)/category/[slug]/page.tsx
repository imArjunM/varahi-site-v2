import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { ProductCard } from "@/components/store/ProductCard";
import { JsonLd } from "@/components/JsonLd";
import { getCategories, getCategoryBySlug, getProductsByCategory, getSettings } from "@/lib/data";
import { siteUrl } from "@/lib/format";

export const revalidate = 3600;

export async function generateStaticParams() {
  return (await getCategories()).map((c) => ({ slug: c.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const [c, s] = await Promise.all([getCategoryBySlug(slug), getSettings()]);
  if (!c) return {};
  const where = s.city ? ` in ${s.city}` : "";
  return {
    title: `${c.name}${where}`,
    description: `${c.description} Order ${c.name.toLowerCase()} from ${s.storeName} on WhatsApp.`.slice(0, 160),
    alternates: { canonical: `/category/${c.slug}` },
    openGraph: { title: `${c.name} | ${s.storeName}`, description: c.description, images: c.image ? [c.image] : undefined },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) notFound();
  const [products, categories] = await Promise.all([getProductsByCategory(category.id), getCategories()]);
  const url = siteUrl();

  return (
    <div className="container-page pt-4">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: url },
              { "@type": "ListItem", position: 2, name: "Shop", item: `${url}/shop` },
              { "@type": "ListItem", position: 3, name: category.name, item: `${url}/category/${category.slug}` },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: category.name,
            description: category.description,
            url: `${url}/category/${category.slug}`,
          },
        ]}
      />
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <Link href="/shop" className="inline-flex items-center gap-1 font-semibold text-leaf">
          <ChevronLeft className="h-4 w-4" /> Shop all
        </Link>
      </nav>
      <header className="mt-3 max-w-2xl">
        <h1 className="font-display text-3xl text-leaf sm:text-[44px] sm:leading-tight">{category.name}</h1>
        {category.description && <p className="mt-2 text-[15px] leading-relaxed text-ink/75 sm:text-base">{category.description}</p>}
      </header>

      <div className="no-scrollbar -mx-4 mt-5 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
        {categories.map((c) => (
          <Link key={c.id} href={`/category/${c.slug}`} className="chip" data-active={c.id === category.id} aria-current={c.id === category.id ? "page" : undefined}>
            {c.name}
          </Link>
        ))}
      </div>

      {products.length ? (
        <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
          {products.map((p, i) => (
            <ProductCard key={p.id} product={p} priority={i < 4} />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-2xl border border-dashed border-line bg-white px-6 py-12 text-center">
          <p className="font-display text-xl text-leaf">New items coming soon</p>
          <p className="mx-auto mt-2 max-w-sm text-[15px] text-muted">We still make these to order. Message us on WhatsApp with what you need.</p>
        </div>
      )}
    </div>
  );
}
