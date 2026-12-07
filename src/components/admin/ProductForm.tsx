"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft, ExternalLink, LoaderCircle, Plus, Trash2, X } from "lucide-react";
import { PhotoManager } from "./PhotoManager";
import { api } from "./client";
import type { Category, Product, ProductOption } from "@/lib/types";

const UNITS = ["per piece", "per pair", "per mozham", "per feet", "per kg", "per 250 g", "per door", "per set"];

export function ProductForm({ product, categories, readOnly }: { product: Product | null; categories: Category[]; readOnly: boolean }) {
  const router = useRouter();
  const isNew = !product;
  const [f, setF] = useState({
    name: product?.name ?? "",
    categoryId: product?.categoryId ?? categories[0]?.id ?? "",
    description: product?.description ?? "",
    images: product?.images ?? [],
    price: String(product?.price ?? ""),
    compareAtPrice: product?.compareAtPrice ? String(product.compareAtPrice) : "",
    unit: product?.unit ?? "per piece",
    stock: String(product?.stock ?? 10),
    featured: product?.featured ?? false,
    active: product?.active ?? true,
    tags: product?.tags.join(", ") ?? "",
    slug: product?.slug ?? "",
  });
  const [options, setOptions] = useState<{ label: string; price: string }[]>(
    (product?.options ?? []).map((o: ProductOption) => ({ label: o.label, price: String(o.price) })),
  );
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  const set = <K extends keyof typeof f>(k: K, v: (typeof f)[K]) => {
    setF((x) => ({ ...x, [k]: v }));
    setSaved(false);
  };

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!f.name.trim()) return setError("Give the product a name.");
    if (!f.categoryId) return setError("Choose a category. Create one first under Categories.");
    const opts = options.filter((o) => o.label.trim());
    if (!opts.length && !(Number(f.price) > 0)) return setError("Enter a price.");
    setBusy(true);
    const payload = {
      ...f,
      price: Number(f.price) || 0,
      compareAtPrice: Number(f.compareAtPrice) || 0,
      stock: Number(f.stock) || 0,
      options: opts.map((o) => ({ label: o.label.trim(), price: Number(o.price) || 0 })),
      ...(isNew ? {} : { slug: f.slug }),
    };
    try {
      if (isNew) {
        await api<{ id: string }>("/api/admin/products", "POST", payload);
        router.push(`/admin/products`);
      } else {
        await api(`/api/admin/products/${product.id}`, "PATCH", payload);
        setSaved(true);
      }
      router.refresh();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function remove() {
    if (!product || !confirm(`Delete “${product.name}”? This can't be undone. To hide it for now, turn off “Show in shop” instead.`)) return;
    setBusy(true);
    try {
      await api(`/api/admin/products/${product.id}`, "DELETE");
      router.push("/admin/products");
      router.refresh();
    } catch (err) {
      setError((err as Error).message);
      setBusy(false);
    }
  }

  const card = "rounded-2xl border border-line bg-white p-4 sm:p-5";

  return (
    <form onSubmit={submit} className="pb-24 lg:pb-0">
      <Link href="/admin/products" className="inline-flex items-center gap-1 text-sm font-semibold text-leaf"><ChevronLeft className="h-4 w-4" /> Products</Link>
      <div className="mt-2 flex items-center justify-between gap-3">
        <h1 className="font-display text-2xl text-leaf sm:text-3xl">{isNew ? "New product" : "Edit product"}</h1>
        {!isNew && (
          <a href={`/product/${product.slug}`} target="_blank" className="inline-flex items-center gap-1.5 text-sm font-semibold text-leaf">
            View in shop <ExternalLink className="h-4 w-4" />
          </a>
        )}
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-[1.2fr_1fr] lg:items-start">
        <div className="space-y-4">
          <section className={card}>
            <h2 className="mb-3 font-bold">Photos</h2>
            <PhotoManager images={f.images} onChange={(v) => set("images", v)} disabled={readOnly} />
            <p className="mt-2 text-xs text-muted">The first photo is the cover. Photos are resized automatically, so straight-from-camera is fine.</p>
          </section>

          <section className={`${card} space-y-4`}>
            <div>
              <label htmlFor="name" className="label">Name</label>
              <input id="name" className="field" value={f.name} onChange={(e) => set("name", e.target.value)} placeholder="e.g. Rose & jasmine wedding malai" />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="cat" className="label">Category</label>
                <select id="cat" className="field" value={f.categoryId} onChange={(e) => set("categoryId", e.target.value)}>
                  {!categories.length && <option value="">Create a category first</option>}
                  {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="unit" className="label">Sold</label>
                <input id="unit" className="field" list="units" value={f.unit} onChange={(e) => set("unit", e.target.value)} />
                <datalist id="units">{UNITS.map((u) => <option key={u} value={u} />)}</datalist>
              </div>
            </div>
            <div>
              <label htmlFor="desc" className="label">Description</label>
              <textarea id="desc" rows={5} className="field h-auto py-3" value={f.description} onChange={(e) => set("description", e.target.value)} placeholder="Flowers used, length, occasion, how long it stays fresh" />
            </div>
          </section>
        </div>

        <div className="space-y-4">
          <section className={`${card} space-y-4`}>
            <h2 className="font-bold">Price</h2>
            {options.length === 0 ? (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="price" className="label">Price (₹)</label>
                  <input id="price" className="field font-bold" type="number" inputMode="numeric" min={0} value={f.price} onChange={(e) => set("price", e.target.value)} />
                </div>
                <div>
                  <label htmlFor="cmp" className="label">Before discount</label>
                  <input id="cmp" className="field" type="number" inputMode="numeric" min={0} value={f.compareAtPrice} onChange={(e) => set("compareAtPrice", e.target.value)} placeholder="Optional" />
                </div>
              </div>
            ) : (
              <div>
                <p className="label">Sizes and prices</p>
                <ul className="space-y-2">
                  {options.map((o, i) => (
                    <li key={i} className="flex gap-2">
                      <input className="field flex-1" aria-label="Size name" placeholder="e.g. 3 ft" value={o.label} onChange={(e) => setOptions((x) => x.map((y, j) => (j === i ? { ...y, label: e.target.value } : y)))} />
                      <span className="relative w-28">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted">₹</span>
                        <input className="field pl-7 font-bold" aria-label="Price" type="number" inputMode="numeric" min={0} value={o.price} onChange={(e) => setOptions((x) => x.map((y, j) => (j === i ? { ...y, price: e.target.value } : y)))} />
                      </span>
                      <button type="button" onClick={() => setOptions((x) => x.filter((_, j) => j !== i))} className="grid h-12 w-10 place-items-center text-muted hover:text-kumkum" aria-label="Remove size"><X className="h-4 w-4" /></button>
                    </li>
                  ))}
                </ul>
                <p className="mt-2 text-xs text-muted">The first size is selected by default in the shop.</p>
              </div>
            )}
            <button
              type="button"
              onClick={() => setOptions((x) => (x.length ? [...x, { label: "", price: "" }] : [{ label: "", price: f.price }, { label: "", price: "" }]))}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-leaf"
            >
              <Plus className="h-4 w-4" /> {options.length ? "Add another size" : "Sell in different sizes"}
            </button>
            {options.length > 0 && (
              <div>
                <label htmlFor="cmp2" className="label">Before discount <span className="font-normal text-muted">(optional, for the first size)</span></label>
                <input id="cmp2" className="field" type="number" inputMode="numeric" min={0} value={f.compareAtPrice} onChange={(e) => set("compareAtPrice", e.target.value)} />
              </div>
            )}
          </section>

          <section className={`${card} space-y-4`}>
            <h2 className="font-bold">Stock and visibility</h2>
            <div>
              <label htmlFor="stock" className="label">In stock today</label>
              <input id="stock" className="field w-32" type="number" inputMode="numeric" min={0} value={f.stock} onChange={(e) => set("stock", e.target.value)} />
              <p className="mt-1 text-xs text-muted">At 0 the product shows as “Sold out today”.</p>
            </div>
            <Toggle checked={f.active} onChange={(v) => set("active", v)} label="Show in shop" />
            <Toggle checked={f.featured} onChange={(v) => set("featured", v)} label="Feature on home page" />
          </section>

          <section className={`${card} space-y-4`}>
            <h2 className="font-bold">Search</h2>
            <div>
              <label htmlFor="tags" className="label">Search words</label>
              <input id="tags" className="field" value={f.tags} onChange={(e) => set("tags", e.target.value)} placeholder="malli, wedding, rose" />
              <p className="mt-1 text-xs text-muted">Separate with commas. Helps customers find this in search.</p>
            </div>
            {!isNew && (
              <div>
                <label htmlFor="slug" className="label">Web address</label>
                <div className="flex items-center rounded-xl border border-line bg-petal/50 pl-3 text-sm text-muted">
                  /product/
                  <input id="slug" className="h-12 flex-1 bg-transparent pr-3 text-ink outline-none" value={f.slug} onChange={(e) => set("slug", e.target.value)} />
                </div>
              </div>
            )}
          </section>

          {!isNew && (
            <button type="button" onClick={remove} disabled={busy || readOnly} className="inline-flex items-center gap-2 text-sm font-semibold text-kumkum">
              <Trash2 className="h-4 w-4" /> Delete product
            </button>
          )}
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-[calc(64px+env(safe-area-inset-bottom))] z-30 border-t border-line bg-white/95 px-4 py-3 backdrop-blur lg:static lg:mt-6 lg:border-0 lg:bg-transparent lg:p-0">
        <div className="mx-auto flex max-w-5xl items-center gap-3">
          {error ? <p role="alert" className="flex-1 text-sm text-kumkum">{error}</p> : saved ? <p className="flex-1 text-sm font-semibold text-leaf">Saved. The shop updates right away.</p> : <span className="flex-1" />}
          <button disabled={busy || readOnly} className="btn-primary h-11 min-w-36">
            {busy && <LoaderCircle className="h-4 w-4 animate-spin" />} {isNew ? "Add product" : "Save changes"}
          </button>
        </div>
      </div>
    </form>
  );
}

function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-3 text-[15px] font-semibold">
      {label}
      <input type="checkbox" className="peer sr-only" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span className="relative h-7 w-12 shrink-0 rounded-full bg-line transition peer-checked:bg-leaf peer-focus-visible:ring-2 peer-focus-visible:ring-marigold after:absolute after:left-0.5 after:top-0.5 after:h-6 after:w-6 after:rounded-full after:bg-white after:shadow after:transition peer-checked:after:translate-x-5" />
    </label>
  );
}
