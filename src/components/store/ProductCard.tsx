import Link from "next/link";
import { ProductImage } from "../ProductImage";
import { QuickAdd } from "./QuickAdd";
import { discountPercent, formatPrice, startingPrice } from "@/lib/format";
import type { Product } from "@/lib/types";

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const price = startingPrice(product);
  const off = discountPercent(product.price, product.compareAtPrice);
  const soldOut = product.stock <= 0;

  return (
    <article className="group relative flex flex-col">
      <Link href={`/product/${product.slug}`} className="block" aria-label={product.name}>
        <div className="relative aspect-square overflow-hidden rounded-[var(--radius-card)] bg-petal sm:aspect-[4/5]">
          <ProductImage
            src={product.images[0]}
            alt={product.name}
            sizes="(min-width: 1024px) 280px, (min-width: 640px) 33vw, 50vw"
            priority={priority}
            className="transition-transform duration-500 group-hover:scale-[1.03]"
          />
          {soldOut ? (
            <span className="absolute left-2 top-2 rounded-full bg-ink/85 px-2.5 py-1 text-[11px] font-bold text-jasmine">Sold out today</span>
          ) : off > 0 ? (
            <span className="absolute left-2 top-2 rounded-full bg-kumkum px-2.5 py-1 text-[11px] font-bold text-white">{off}% off</span>
          ) : null}
        </div>
      </Link>
      <div className="mt-2.5 flex flex-1 items-start gap-2">
        <div className="min-w-0 flex-1">
          <h3 className="line-clamp-2 text-[14px] font-semibold leading-snug text-ink sm:text-[15px]">
            <Link href={`/product/${product.slug}`}>{product.name}</Link>
          </h3>
          <p className="mt-1 flex flex-wrap items-baseline gap-x-1.5">
            <span className="text-[15px] font-bold text-leaf">
              {product.options.length > 1 && <span className="text-xs font-semibold text-muted">from </span>}
              {formatPrice(price)}
            </span>
            {product.compareAtPrice && product.compareAtPrice > product.price && (
              <s className="text-xs text-muted">{formatPrice(product.compareAtPrice)}</s>
            )}
          </p>
          <p className="text-xs text-muted">{product.unit}</p>
        </div>
        {!soldOut && (
          <QuickAdd
            product={{
              id: product.id,
              slug: product.slug,
              name: product.name,
              image: product.images[0] ?? "",
              unit: product.unit,
              price: product.options[0]?.price ?? product.price,
              option: product.options[0]?.label ?? null,
              hasChoices: product.options.length > 1,
            }}
          />
        )}
      </div>
    </article>
  );
}
