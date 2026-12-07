"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { Camera, Check, LoaderCircle, Pencil, Star } from "lucide-react";
import { ProductImage } from "../ProductImage";
import { api, uploadPhoto } from "./client";
import type { Product, ProductOption } from "@/lib/types";

type State = "idle" | "saving" | "saved" | "error";

/** One product with everything the owner changes daily editable in place:
 *  cover photo, price(s), stock and whether it shows in the shop. */
export function QuickRow({ product, categoryName, readOnly }: { product: Product; categoryName: string; readOnly: boolean }) {
  const [p, setP] = useState(product);
  const [state, setState] = useState<State>("idle");
  const [error, setError] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);
  const savedTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  async function save(patch: Partial<Product>) {
    if (readOnly) return;
    setState("saving");
    setError("");
    try {
      const updated = await api<Product>(`/api/admin/products/${p.id}`, "PATCH", patch);
      setP(updated);
      setState("saved");
      clearTimeout(savedTimer.current);
      savedTimer.current = setTimeout(() => setState("idle"), 1800);
    } catch (e) {
      setState("error");
      setError((e as Error).message);
    }
  }

  async function onPhoto(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setState("saving");
    try {
      const url = await uploadPhoto(file);
      // Replace the cover photo, keep the rest of the gallery
      await save({ images: [url, ...p.images.slice(1)] });
    } catch (err) {
      setState("error");
      setError((err as Error).message);
    }
  }

  function commitPrice(value: string) {
    const n = Math.max(0, Math.round(Number(value) || 0));
    if (n !== p.price) save({ price: n });
  }
  function commitOption(i: number, value: string) {
    const n = Math.max(0, Math.round(Number(value) || 0));
    if (n === p.options[i].price) return;
    const options: ProductOption[] = p.options.map((o, j) => (j === i ? { ...o, price: n } : o));
    save({ options });
  }
  function commitStock(value: string) {
    const n = Math.max(0, Math.floor(Number(value) || 0));
    if (n !== p.stock) save({ stock: n });
  }
  const onEnter = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") (e.target as HTMLInputElement).blur();
  };

  const priceInput = "h-10 w-[88px] rounded-lg border border-line bg-white pl-6 pr-2 text-right font-bold tabular-nums outline-none focus:border-leaf focus:ring-2 focus:ring-leaf/15";

  return (
    <li className={`rounded-2xl border bg-white p-3 transition sm:p-4 ${p.active ? "border-line" : "border-dashed border-line opacity-70"}`}>
      <div className="flex gap-3">
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          disabled={readOnly}
          className="group relative h-[88px] w-[72px] shrink-0 overflow-hidden rounded-xl bg-petal"
          aria-label={`Change photo of ${p.name}`}
        >
          <ProductImage src={p.images[0]} alt={p.name} sizes="72px" />
          <span className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-1 bg-ink/65 py-1 text-[11px] font-semibold text-white">
            <Camera className="h-3.5 w-3.5" /> {p.images[0] ? "Change" : "Add"}
          </span>
        </button>
        <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={onPhoto} />

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="flex items-center gap-1.5 font-semibold leading-snug">
                {p.featured && <Star className="h-3.5 w-3.5 shrink-0 fill-marigold text-marigold" aria-label="Featured" />}
                <span className="line-clamp-2">{p.name}</span>
              </p>
              <p className="text-xs text-muted">{categoryName} · {p.unit}</p>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <span className="grid h-8 w-8 place-items-center" aria-live="polite">
                {state === "saving" && <LoaderCircle className="h-4 w-4 animate-spin text-muted" aria-label="Saving" />}
                {state === "saved" && <Check className="h-4 w-4 text-leaf" strokeWidth={3} aria-label="Saved" />}
              </span>
              <Link href={`/admin/products/${p.id}`} className="grid h-9 w-9 place-items-center rounded-full text-ink/70 hover:bg-petal" aria-label={`Edit ${p.name}`}>
                <Pencil className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="mt-2 flex flex-wrap items-end gap-x-3 gap-y-2">
            {p.options.length ? (
              p.options.map((o, i) => (
                <label key={o.label + i} className="text-xs font-semibold text-muted">
                  <span className="mb-0.5 block max-w-[88px] truncate">{o.label}</span>
                  <span className="relative block">
                    <span className="absolute left-2 top-1/2 -translate-y-1/2 text-sm text-muted">₹</span>
                    <input key={o.price} type="number" inputMode="numeric" min={0} defaultValue={o.price} disabled={readOnly} onBlur={(e) => commitOption(i, e.target.value)} onKeyDown={onEnter} className={`${priceInput} text-ink`} />
                  </span>
                </label>
              ))
            ) : (
              <label className="text-xs font-semibold text-muted">
                <span className="mb-0.5 block">Price</span>
                <span className="relative block">
                  <span className="absolute left-2 top-1/2 -translate-y-1/2 text-sm text-muted">₹</span>
                  <input key={p.price} type="number" inputMode="numeric" min={0} defaultValue={p.price} disabled={readOnly} onBlur={(e) => commitPrice(e.target.value)} onKeyDown={onEnter} className={`${priceInput} text-ink`} />
                </span>
              </label>
            )}
            <label className="text-xs font-semibold text-muted">
              <span className="mb-0.5 block">Stock</span>
              <input
                key={`s${p.stock}`}
                type="number"
                inputMode="numeric"
                min={0}
                defaultValue={p.stock}
                disabled={readOnly}
                onBlur={(e) => commitStock(e.target.value)}
                onKeyDown={onEnter}
                className={`h-10 w-[72px] rounded-lg border px-2 text-right font-bold tabular-nums outline-none focus:border-leaf focus:ring-2 focus:ring-leaf/15 ${p.stock <= 0 ? "border-kumkum/40 bg-kumkum-soft text-kumkum" : "border-line text-ink"}`}
              />
            </label>
            <label className="ml-auto flex h-10 cursor-pointer items-center gap-2 text-xs font-semibold text-muted">
              In shop
              <input type="checkbox" checked={p.active} disabled={readOnly} onChange={(e) => save({ active: e.target.checked })} className="peer sr-only" />
              <span className="relative h-6 w-10 rounded-full bg-line transition peer-checked:bg-leaf peer-focus-visible:ring-2 peer-focus-visible:ring-marigold after:absolute after:left-0.5 after:top-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:shadow after:transition peer-checked:after:translate-x-4" />
            </label>
          </div>
          {state === "error" && <p role="alert" className="mt-2 text-sm text-kumkum">{error}</p>}
        </div>
      </div>
    </li>
  );
}
