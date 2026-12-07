"use client";

import Link from "next/link";
import { Plus } from "lucide-react";
import { cart } from "./cart";

type Props = {
  product: { id: string; slug: string; name: string; image: string; unit: string; price: number; option: string | null; hasChoices: boolean };
};

/** One-tap add for simple products; products with sizes open the detail page. */
export function QuickAdd({ product }: Props) {
  const cls =
    "grid h-9 w-9 shrink-0 place-items-center rounded-full bg-leaf text-jasmine shadow-sm transition active:scale-90";
  if (product.hasChoices) {
    return (
      <Link href={`/product/${product.slug}`} className={cls} aria-label={`Choose size for ${product.name}`}>
        <Plus className="h-[18px] w-[18px]" strokeWidth={2.5} />
      </Link>
    );
  }
  return (
    <button
      type="button"
      className={cls}
      aria-label={`Add ${product.name} to cart`}
      onClick={() =>
        cart.add({
          productId: product.id,
          slug: product.slug,
          name: product.name,
          image: product.image,
          unit: product.unit,
          price: product.price,
          option: product.option,
        })
      }
    >
      <Plus className="h-[18px] w-[18px]" strokeWidth={2.5} />
    </button>
  );
}
