import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft, Leaf, Truck } from "lucide-react";
import { Gallery } from "@/components/store/Gallery";
import { ProductActions } from "@/components/store/ProductActions";
import { ProductCard } from "@/components/store/ProductCard";
import { JsonLd } from "@/components/JsonLd";
import { getCategories, getProductBySlug, getProducts, getSettings } from "@/lib/data";
import { discountPercent, formatPrice, siteUrl, startingPrice } from "@/lib/format";
import { whatsappLink } from "@/lib/whatsapp";

export const revalidate = 3600;

export async function generateStaticParams() {
  return (await getProducts()).map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const [p, s] = await Promise.all([getProductBySlug(slug), getSettings()]);
  if (!p) return {};
  const price = formatPrice(startingPrice(p));
  const desc = `${p.name} ${p.options.length > 1 ? "from " : "at "}${price} ${p.unit}. ${p.description}`.slice(0, 158);
  return {
    title: p.name,
    description: desc,
    alternates: { canonical: `/product/${p.slug}` },
    openGraph: {
      title: `${p.name} | ${s.storeName}`,
      description: desc,
      images: p.images.length ? p.images.slice(0, 1) : undefined,
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();
  const [settings, categories, all] = await Promise.all([getSettings(), getCategories(), getProducts()]);
  const category = categories.find((c) => c.id === product.categoryId);
  const related = all.filter((p) => p.categoryId === product.categoryId && p.id !== product.id).slice(0, 4);
  const url = siteUrl();
  const off = discountPercent(product.price, product.compareAtPrice);
  const askHref = whatsappLink(settings.whatsapp, `Hello! Is "${product.name}" available? ${url}/product/${product.slug}`);
  const prices = product.options.length ? product.options.map((o) => o.price) : [product.price];
  const availability = product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock";

  return (
    <div className="pb-[calc(84px+env(safe-area-inset-bottom))] sm:pb-0">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Product",
            name: product.name,
            description: product.description,
            image: product.images.length ? product.images : undefined,
            sku: product.id,
            category: category?.name,
            brand: { "@type": "Brand", name: settings.storeName },
            offers:
              prices.length > 1
                ? { "@type": "AggregateOffer", priceCurrency: "INR", lowPrice: Math.min(...prices), highPrice: Math.max(...prices), offerCount: prices.length, availability, url: `${url}/product/${product.slug}` }
                : { "@type": "Offer", priceCurrency: "INR", price: prices[0], availability, url: `${url}/product/${product.slug}`, seller: { "@id": `${url}/#store` } },
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: url },
              ...(category ? [{ "@type": "ListItem", position: 2, name: category.name, item: `${url}/category/${category.slug}` }] : []),
              { "@type": "ListItem", position: category ? 3 : 2, name: product.name, item: `${url}/product/${product.slug}` },
            ],
          },
        ]}
      />

      <div className="container-page pt-3 sm:pt-6">
        <nav aria-label="Breadcrumb" className="mb-3 text-sm">
          <Link href={category ? `/category/${category.slug}` : "/shop"} className="inline-flex items-center gap-1 font-semibold text-leaf">
            <ChevronLeft className="h-4 w-4" /> {category?.name ?? "Shop all"}
          </Link>
        </nav>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,560px)_1fr] lg:gap-12">
          <Gallery images={product.images} name={product.name} />

          <div className="lg:pt-2">
            <h1 className="font-display text-[28px] leading-tight text-leaf sm:text-4xl">{product.name}</h1>
            <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="text-2xl font-extrabold text-ink">
                {product.options.length > 1 && <span className="text-base font-semibold text-muted">from </span>}
                {formatPrice(startingPrice(product))}
              </span>
              {off > 0 && (
                <>
                  <s className="text-muted">{formatPrice(product.compareAtPrice!)}</s>
                  <span className="rounded-full bg-kumkum-soft px-2.5 py-0.5 text-sm font-bold text-kumkum">{off}% off</span>
                </>
              )}
              <span className="text-sm text-muted">{product.unit}</span>
            </div>
            {product.stock > 0 && product.stock <= 5 && (
              <p className="mt-2 text-sm font-semibold text-kumkum">Only {product.stock} left for today</p>
            )}

            <ProductActions
              product={{
                id: product.id,
                slug: product.slug,
                name: product.name,
                image: product.images[0] ?? "",
                unit: product.unit,
                price: product.price,
                options: product.options,
                stock: product.stock,
              }}
              whatsappHref={askHref}
            />

            {product.description && (
              <section className="mt-8">
                <h2 className="text-base font-bold text-ink">About this product</h2>
                <p className="mt-2 whitespace-pre-line text-[15px] leading-relaxed text-ink/80">{product.description}</p>
              </section>
            )}

            <ul className="mt-6 space-y-3 rounded-2xl bg-petal p-4 text-[14px] text-ink/80">
              <li className="flex gap-3">
                <Leaf className="mt-0.5 h-5 w-5 shrink-0 text-leaf" />
                <span>Strung fresh on the day you need it. Flower colours can vary slightly with the season.</span>
              </li>
              <li className="flex gap-3">
                <Truck className="mt-0.5 h-5 w-5 shrink-0 text-leaf" />
                <span>{settings.deliveryNote}</span>
              </li>
            </ul>

            <a href={askHref} target="_blank" rel="noopener" className="mt-4 inline-block text-sm font-semibold text-leaf underline underline-offset-4">
              Have a question about this product? Ask on WhatsApp
            </a>
          </div>
        </div>

        {related.length > 0 && (
          <section className="mt-14" aria-labelledby="rel-h">
            <h2 id="rel-h" className="mb-4 font-display text-2xl text-leaf">You may also need</h2>
            <div className="grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-4 lg:gap-x-6">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
