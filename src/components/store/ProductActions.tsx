"use client";

import { useState } from "react";
import Link from "next/link";
import { Minus, Plus } from "lucide-react";
import { cart, cartCount, useCart } from "./cart";
import { formatPrice } from "@/lib/format";
import type { ProductOption } from "@/lib/types";

type Props = {
  product: {
    id: string;
    slug: string;
    name: string;
    image: string;
    unit: string;
    price: number;
    options: ProductOption[];
    stock: number;
  };
  whatsappHref: string;
};

export function ProductActions({ product, whatsappHref }: Props) {
  const [opt, setOpt] = useState(0);
  const [qty, setQty] = useState(1);
  const count = cartCount(useCart());
  const option = product.options[opt] ?? null;
  const unitPrice = option ? option.price : product.price;
  const soldOut = product.stock <= 0;
  const maxQty = Math.max(1, Math.min(99, product.stock));

  function add() {
    cart.add(
      {
        productId: product.id,
        slug: product.slug,
        name: product.name,
        image: product.image,
        unit: product.unit,
        price: unitPrice,
        option: option?.label ?? null,
      },
      qty,
    );
    setQty(1);
  }

  const qtyControl = (
    <div className="flex h-12 items-center rounded-full border border-line bg-white">
      <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid h-12 w-12 place-items-center rounded-full text-ink active:scale-90 disabled:opacity-40" disabled={qty <= 1} aria-label="Decrease quantity">
        <Minus className="h-4 w-4" />
      </button>
      <output className="w-7 text-center text-base font-bold tabular-nums" aria-live="polite">{qty}</output>
      <button type="button" onClick={() => setQty((q) => Math.min(maxQty, q + 1))} className="grid h-12 w-12 place-items-center rounded-full text-ink active:scale-90 disabled:opacity-40" disabled={qty >= maxQty} aria-label="Increase quantity">
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );

  return (
    <>
      {product.options.length > 0 && (
        <fieldset className="mt-6">
          <legend className="label">Choose size</legend>
          <div className="flex flex-wrap gap-2">
            {product.options.map((o, i) => (
              <button
                key={o.label}
                type="button"
                onClick={() => setOpt(i)}
                aria-pressed={i === opt}
                className={`flex min-h-12 flex-col items-start justify-center rounded-2xl border px-4 py-2 text-left transition active:scale-[0.97] ${
                  i === opt ? "border-leaf bg-leaf-soft ring-1 ring-leaf" : "border-line bg-white"
                }`}
              >
                <span className="text-sm font-semibold text-ink">{o.label}</span>
                <span className="text-[13px] font-bold text-leaf">{formatPrice(o.price)}</span>
              </button>
            ))}
          </div>
        </fieldset>
      )}

      {/* Desktop / tablet inline actions */}
      <div className="mt-6 hidden items-center gap-3 sm:flex">
        {soldOut ? (
          <a href={whatsappHref} target="_blank" rel="noopener" className="btn-ghost flex-1">Sold out today. Ask on WhatsApp</a>
        ) : (
          <>
            {qtyControl}
            <button type="button" onClick={add} className="btn-primary flex-1">
              Add to cart · {formatPrice(unitPrice * qty)}
            </button>
          </>
        )}
      </div>
      {count > 0 && (
        <Link href="/cart" className="mt-3 hidden text-sm font-semibold text-leaf underline underline-offset-4 sm:inline-block">
          Review cart ({count}) and send enquiry
        </Link>
      )}

      {/* Phone: app-style action bar pinned to the bottom */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-jasmine/95 px-4 pt-3 pb-[calc(12px+env(safe-area-inset-bottom))] backdrop-blur-md sm:hidden">
        {soldOut ? (
          <a href={whatsappHref} target="_blank" rel="noopener" className="btn-ghost w-full">Sold out today. Ask on WhatsApp</a>
        ) : (
          <div className="flex items-center gap-2">
            {qtyControl}
            <button type="button" onClick={add} className="btn-primary flex-1 px-3">
              Add · {formatPrice(unitPrice * qty)}
            </button>
            {count > 0 && (
              <Link href="/cart" className="relative grid h-12 w-12 shrink-0 place-items-center rounded-full bg-marigold text-sm font-bold text-ink" aria-label={`Go to cart, ${count} items`}>
                {count}
              </Link>
            )}
          </div>
        )}
      </div>
    </>
  );
}
