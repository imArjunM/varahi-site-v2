"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { cart, type CartLine } from "./cart";

export function AddedToast() {
  const [line, setLine] = useState<CartLine | null>(null);
  const [n, setN] = useState(0);
  const path = usePathname();
  const hasBar = path.startsWith("/product/");

  useEffect(
    () =>
      cart.onAdd((l) => {
        setLine(l);
        setN((x) => x + 1);
      }),
    [],
  );
  useEffect(() => {
    if (!line) return;
    const t = setTimeout(() => setLine(null), 3200);
    return () => clearTimeout(t);
  }, [n, line]);
  useEffect(() => setLine(null), [path]);

  if (!line) return null;
  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed inset-x-0 z-[60] px-4 lg:bottom-6 ${hasBar ? "bottom-[calc(92px+env(safe-area-inset-bottom))]" : "bottom-[calc(76px+env(safe-area-inset-bottom))]"}`}
    >
      <div key={n} className="sheet-up mx-auto flex max-w-md items-center gap-3 rounded-2xl bg-ink px-4 py-3 text-jasmine shadow-[0_12px_32px_-12px_rgba(23,64,43,0.55)]">
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-marigold text-ink">
          <Check className="h-4 w-4" strokeWidth={3} />
        </span>
        <p className="min-w-0 flex-1 text-sm">
          <span className="block truncate font-semibold">{line.name}</span>
          <span className="text-jasmine/70">Added to your cart{line.option ? ` · ${line.option}` : ""}</span>
        </p>
        <Link href="/cart" className="shrink-0 rounded-full bg-jasmine px-4 py-2 text-sm font-bold text-leaf">
          View cart
        </Link>
      </div>
    </div>
  );
}
