"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useEffect, useState } from "react";
import { cart, cartCount, useCart } from "./cart";

export function CartBadge({ count }: { count: number }) {
  const [bump, setBump] = useState(0);
  useEffect(() => cart.onAdd(() => setBump((b) => b + 1)), []);
  if (!count) return null;
  return (
    <span
      key={bump}
      className="bump absolute -right-1.5 -top-1 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-kumkum px-1 text-[11px] font-bold leading-none text-white"
    >
      {count > 99 ? "99+" : count}
    </span>
  );
}

export function CartButton() {
  const lines = useCart();
  const count = cartCount(lines);
  return (
    <Link
      href="/cart"
      className="relative inline-flex h-11 items-center gap-2 rounded-full bg-leaf pl-4 pr-5 text-sm font-semibold text-jasmine transition active:scale-95"
      aria-label={`Cart, ${count} item${count === 1 ? "" : "s"}`}
    >
      <span className="relative">
        <ShoppingBag className="h-5 w-5" strokeWidth={1.8} />
        <CartBadge count={count} />
      </span>
      Cart
    </Link>
  );
}
