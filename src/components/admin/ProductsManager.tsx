"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { LoaderCircle, Percent, Plus, Search, X } from "lucide-react";
import { QuickRow } from "./QuickRow";
import { api } from "./client";
import type { Category, Product } from "@/lib/types";

type Filter = "all" | "hidden" | "low" | "nophoto";

export function ProductsManager({ products, categories, readOnly, initialFilter }: { products: Product[]; categories: Category[]; readOnly: boolean; initialFilter?: string }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("all");
  const [filter, setFilter] = useState<Filter>((["hidden", "low", "nophoto"].includes(initialFilter ?? "") ? initialFilter : "all") as Filter);
  const [bulkOpen, setBulkOpen] = useState(false);
  const catName = (id: string) => categories.find((c) => c.id === id)?.name ?? "No category";

  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    return products.filter((p) => {
      if (cat !== "all" && p.categoryId !== cat) return false;
      if (filter === "hidden" && p.active) return false;
      if (filter === "low" && p.stock > 5) return false;
      if (filter === "nophoto" && p.images.length) return false;
      return !t || p.name.toLowerCase().includes(t);
    });
  }, [products, q, cat, filter]);

  const filters: { v: Filter; label: string }[] = [
    { v: "all", label: `All (${products.length})` },
    { v: "low", label: "Low stock" },
    { v: "nophoto", label: "No photo" },
    { v: "hidden", label: "Hidden" },
  ];

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl text-leaf sm:text-3xl">Products</h1>
          <p className="text-sm text-muted">Tap a photo to replace it. Prices and stock save when you leave the box.</p>
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => setBulkOpen((v) => !v)} className="btn-ghost h-11 px-4" aria-expanded={bulkOpen}>
            <Percent className="h-4 w-4" /> Adjust prices
          </button>
          <Link href="/admin/products/new" className="btn-primary h-11 px-4"><Plus className="h-5 w-5" /> Add</Link>
        </div>
      </div>

      {bulkOpen && <BulkPrice categories={categories} onClose={() => setBulkOpen(false)} readOnly={readOnly} />}

      <div className="sticky top-14 z-30 -mx-4 mt-4 space-y-2 bg-[#f7f4ec]/95 px-4 py-2 backdrop-blur lg:top-0 lg:mx-0 lg:px-0">
        <div className="flex gap-2">
          <label className="relative flex-1">
            <span className="sr-only">Search products</span>
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products" className="field h-11 min-h-11 pl-10" type="search" />
          </label>
          <select value={cat} onChange={(e) => setCat(e.target.value)} className="field h-11 min-h-11 w-auto max-w-[45%] text-sm font-semibold" aria-label="Category">
            <option value="all">All categories</option>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <div className="no-scrollbar flex gap-2 overflow-x-auto">
          {filters.map((f) => (
            <button key={f.v} type="button" className="chip h-9" data-active={filter === f.v} onClick={() => setFilter(f.v)}>{f.label}</button>
          ))}
        </div>
      </div>

      {list.length ? (
        <ul className="mt-3 grid gap-3 xl:grid-cols-2">
          {list.map((p) => (
            <QuickRow key={p.id + p.updatedAt} product={p} categoryName={catName(p.categoryId)} readOnly={readOnly} />
          ))}
        </ul>
      ) : (
        <div className="mt-6 rounded-2xl border border-dashed border-line bg-white p-8 text-center">
          <p className="font-semibold">No products match</p>
          <p className="mt-1 text-sm text-muted">Change the search or filters, or add a new product.</p>
        </div>
      )}
    </div>
  );
}

function BulkPrice({ categories, onClose, readOnly }: { categories: Category[]; onClose: () => void; readOnly: boolean }) {
  const router = useRouter();
  const [categoryId, setCategoryId] = useState("all");
  const [percent, setPercent] = useState("10");
  const [roundTo, setRoundTo] = useState("10");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");

  async function apply() {
    const n = Number(percent);
    const scope = categoryId === "all" ? "every product" : `every product in ${categories.find((c) => c.id === categoryId)?.name}`;
    if (!confirm(`${n > 0 ? "Raise" : "Lower"} prices of ${scope} by ${Math.abs(n)}%?`)) return;
    setBusy(true);
    setMsg("");
    try {
      const r = await api<{ updated: number }>("/api/admin/products/bulk-price", "POST", { categoryId, percent: n, roundTo: Number(roundTo) });
      setMsg(`Updated ${r.updated} product${r.updated === 1 ? "" : "s"}.`);
      router.refresh();
    } catch (e) {
      setMsg((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="sheet-up mt-4 rounded-2xl border border-line bg-white p-4">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="font-bold">Adjust prices together</h2>
          <p className="text-sm text-muted">For market changes: use 15 to raise by 15%, or -10 to lower by 10%.</p>
        </div>
        <button onClick={onClose} className="grid h-9 w-9 place-items-center rounded-full hover:bg-petal" aria-label="Close"><X className="h-4 w-4" /></button>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_120px_140px_auto] sm:items-end">
        <label><span className="label">Products</span>
          <select className="field h-11 min-h-11" value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
            <option value="all">All products</option>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </label>
        <label><span className="label">Change %</span>
          <input className="field h-11 min-h-11" type="number" inputMode="numeric" value={percent} onChange={(e) => setPercent(e.target.value)} />
        </label>
        <label><span className="label">Round to</span>
          <select className="field h-11 min-h-11" value={roundTo} onChange={(e) => setRoundTo(e.target.value)}>
            <option value="1">₹1</option><option value="5">₹5</option><option value="10">₹10</option>
          </select>
        </label>
        <button onClick={apply} disabled={busy || readOnly || !Number(percent)} className="btn-primary h-11">
          {busy && <LoaderCircle className="h-4 w-4 animate-spin" />} Apply
        </button>
      </div>
      {msg && <p className="mt-3 text-sm font-semibold text-leaf">{msg}</p>}
    </div>
  );
}
