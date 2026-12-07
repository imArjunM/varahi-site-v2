"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowDown, ArrowUp, ExternalLink, LoaderCircle, Plus, Trash2 } from "lucide-react";
import { PhotoManager } from "./PhotoManager";
import { api } from "./client";
import type { Category } from "@/lib/types";

export function CategoriesManager({ categories, counts, readOnly }: { categories: Category[]; counts: Record<string, number>; readOnly: boolean }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function add(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    setBusy(true);
    setError("");
    try {
      await api("/api/admin/categories", "POST", { name });
      setName("");
      router.refresh();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function swap(i: number, d: -1 | 1) {
    const a = categories[i];
    const b = categories[i + d];
    if (!a || !b) return;
    await Promise.all([
      api(`/api/admin/categories/${a.id}`, "PATCH", { order: i + d + 1 }),
      api(`/api/admin/categories/${b.id}`, "PATCH", { order: i + 1 }),
    ]);
    router.refresh();
  }

  return (
    <div>
      <h1 className="font-display text-2xl text-leaf sm:text-3xl">Categories</h1>
      <p className="text-sm text-muted">These group your products in the shop. The order here is the order customers see.</p>

      <form onSubmit={add} className="mt-5 flex gap-2">
        <input className="field h-11 min-h-11 flex-1" placeholder="New category name, e.g. Navaratri garlands" value={name} onChange={(e) => setName(e.target.value)} aria-label="New category name" />
        <button disabled={busy || readOnly || !name.trim()} className="btn-primary h-11 px-4">
          {busy ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Plus className="h-5 w-5" />} Add
        </button>
      </form>
      {error && <p role="alert" className="mt-2 text-sm text-kumkum">{error}</p>}

      <ul className="mt-5 space-y-3">
        {categories.map((c, i) => (
          <CategoryRow key={c.id + c.order} c={c} count={counts[c.id] ?? 0} readOnly={readOnly} first={i === 0} last={i === categories.length - 1} onMove={(d) => swap(i, d)} />
        ))}
      </ul>
    </div>
  );
}

function CategoryRow({ c, count, readOnly, first, last, onMove }: { c: Category; count: number; readOnly: boolean; first: boolean; last: boolean; onMove: (d: -1 | 1) => void }) {
  const router = useRouter();
  const [v, setV] = useState(c);
  const [state, setState] = useState<"idle" | "saving" | "saved">("idle");
  const [error, setError] = useState("");

  async function save(patch: Partial<Category>) {
    setV((x) => ({ ...x, ...patch }));
    setState("saving");
    setError("");
    try {
      await api(`/api/admin/categories/${c.id}`, "PATCH", patch);
      setState("saved");
      setTimeout(() => setState("idle"), 1500);
    } catch (err) {
      setState("idle");
      setError((err as Error).message);
    }
  }

  async function remove() {
    if (!confirm(`Delete the category “${c.name}”?`)) return;
    try {
      await api(`/api/admin/categories/${c.id}`, "DELETE");
      router.refresh();
    } catch (err) {
      setError((err as Error).message);
    }
  }

  return (
    <li className={`rounded-2xl border bg-white p-3 sm:p-4 ${v.active ? "border-line" : "border-dashed border-line opacity-70"}`}>
      <div className="flex gap-3">
        <div className="w-20 shrink-0">
          <PhotoManager images={v.image ? [v.image] : []} onChange={(imgs) => save({ image: imgs[0] ?? "" })} max={1} folder="categories" disabled={readOnly} />
        </div>
        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex items-center gap-2">
            <input className="field h-10 min-h-10 flex-1 font-semibold" defaultValue={v.name} disabled={readOnly} aria-label="Category name" onBlur={(e) => e.target.value.trim() !== v.name && save({ name: e.target.value.trim() })} />
            <span className="w-14 text-right text-xs text-muted">{state === "saving" ? "Saving…" : state === "saved" ? "Saved" : `${count} item${count === 1 ? "" : "s"}`}</span>
          </div>
          <textarea className="field h-auto py-2 text-sm" rows={2} defaultValue={v.description} disabled={readOnly} aria-label="Description" placeholder="Short description shown on the category page (good for Google)" onBlur={(e) => e.target.value !== v.description && save({ description: e.target.value })} />
          <div className="flex flex-wrap items-center gap-1">
            <button type="button" onClick={() => onMove(-1)} disabled={first || readOnly} className="grid h-9 w-9 place-items-center rounded-full hover:bg-petal disabled:opacity-30" aria-label="Move up"><ArrowUp className="h-4 w-4" /></button>
            <button type="button" onClick={() => onMove(1)} disabled={last || readOnly} className="grid h-9 w-9 place-items-center rounded-full hover:bg-petal disabled:opacity-30" aria-label="Move down"><ArrowDown className="h-4 w-4" /></button>
            <a href={`/category/${v.slug}`} target="_blank" className="grid h-9 w-9 place-items-center rounded-full hover:bg-petal" aria-label="View in shop"><ExternalLink className="h-4 w-4" /></a>
            <button type="button" onClick={remove} disabled={readOnly} className="grid h-9 w-9 place-items-center rounded-full text-kumkum hover:bg-kumkum-soft" aria-label="Delete category"><Trash2 className="h-4 w-4" /></button>
            <label className="ml-auto flex cursor-pointer items-center gap-2 text-xs font-semibold text-muted">
              In shop
              <input type="checkbox" checked={v.active} disabled={readOnly} onChange={(e) => save({ active: e.target.checked })} className="peer sr-only" />
              <span className="relative h-6 w-10 rounded-full bg-line transition peer-checked:bg-leaf after:absolute after:left-0.5 after:top-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:shadow after:transition peer-checked:after:translate-x-4" />
            </label>
          </div>
          {error && <p role="alert" className="text-sm text-kumkum">{error}</p>}
        </div>
      </div>
    </li>
  );
}
