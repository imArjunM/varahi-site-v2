"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import { ProductCard } from "./ProductCard";
import { startingPrice } from "@/lib/format";
import type { Category, Product } from "@/lib/types";

type Sort = "popular" | "low" | "high" | "new";

export function ShopBrowser({ products, categories }: { products: Product[]; categories: Category[] }) {
  const params = useSearchParams();
  const inputRef = useRef<HTMLInputElement>(null);
  const [q, setQ] = useState(params.get("q") ?? "");
  const [cat, setCat] = useState<string>(params.get("c") ?? "all");
  const [sort, setSort] = useState<Sort>("popular");

  useEffect(() => {
    if (params.get("search")) inputRef.current?.focus();
  }, [params]);

  // Keep the URL shareable without triggering navigation
  useEffect(() => {
    const sp = new URLSearchParams();
    if (q) sp.set("q", q);
    if (cat !== "all") sp.set("c", cat);
    const qs = sp.toString();
    window.history.replaceState(null, "", qs ? `/shop?${qs}` : "/shop");
  }, [q, cat]);

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    const catId = categories.find((c) => c.slug === cat)?.id;
    let out = products.filter((p) => {
      if (catId && p.categoryId !== catId) return false;
      if (!term) return true;
      return [p.name, p.description, ...p.tags].join(" ").toLowerCase().includes(term);
    });
    if (sort === "low") out = [...out].sort((a, b) => startingPrice(a) - startingPrice(b));
    if (sort === "high") out = [...out].sort((a, b) => startingPrice(b) - startingPrice(a));
    if (sort === "new") out = [...out].sort((a, b) => +new Date(b.updatedAt) - +new Date(a.updatedAt));
    return out;
  }, [products, categories, q, cat, sort]);

  return (
    <>
      <div className="sticky top-16 z-30 -mx-4 border-b border-line/70 bg-jasmine/95 px-4 pb-3 pt-3 backdrop-blur-md sm:mx-0 sm:px-0">
        <div className="flex gap-2">
          <label className="relative flex-1">
            <span className="sr-only">Search flowers</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
            <input
              ref={inputRef}
              type="search"
              inputMode="search"
              enterKeyHint="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search jasmine, rose, wedding…"
              className="field rounded-full pl-11 pr-10"
            />
            {q && (
              <button type="button" onClick={() => setQ("")} aria-label="Clear search" className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full text-muted hover:bg-petal">
                <X className="h-4 w-4" />
              </button>
            )}
          </label>
          <label className="relative w-[118px] shrink-0 sm:w-44">
            <span className="sr-only">Sort</span>
            <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="field appearance-none truncate rounded-full pr-3 text-sm font-semibold">
              <option value="popular">Popular</option>
              <option value="low">Price: low to high</option>
              <option value="high">Price: high to low</option>
              <option value="new">Newest</option>
            </select>
          </label>
        </div>
        <div className="no-scrollbar -mx-4 mt-3 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
          <button type="button" className="chip" data-active={cat === "all"} onClick={() => setCat("all")}>All</button>
          {categories.map((c) => (
            <button key={c.id} type="button" className="chip" data-active={cat === c.slug} onClick={() => setCat(c.slug)}>
              {c.name}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-4 text-sm text-muted" aria-live="polite">
        {list.length} {list.length === 1 ? "item" : "items"}
        {q ? ` for “${q}”` : ""}
      </p>

      {list.length ? (
        <div className="mt-3 grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
          {list.map((p, i) => (
            <ProductCard key={p.id} product={p} priority={i < 4} />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-2xl border border-dashed border-line bg-white px-6 py-12 text-center">
          <p className="font-display text-xl text-leaf">Nothing matches that yet</p>
          <p className="mx-auto mt-2 max-w-sm text-[15px] text-muted">Try a flower name like “malli” or “rose”, or clear the filters. We also make flowers to order, so ask us on WhatsApp.</p>
          <button type="button" className="btn-ghost mt-5" onClick={() => { setQ(""); setCat("all"); }}>Clear filters</button>
        </div>
      )}
    </>
  );
}
