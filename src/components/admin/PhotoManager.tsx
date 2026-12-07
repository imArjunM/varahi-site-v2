"use client";

import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ImagePlus, LoaderCircle, Trash2 } from "lucide-react";
import { ProductImage } from "../ProductImage";
import { uploadPhoto } from "./client";

export function PhotoManager({
  images,
  onChange,
  max = 8,
  folder = "products",
  disabled = false,
}: {
  images: string[];
  onChange: (next: string[]) => void;
  max?: number;
  folder?: "products" | "categories";
  disabled?: boolean;
}) {
  const ref = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(0);
  const [error, setError] = useState("");
  const latest = useRef(images);
  latest.current = images;

  async function onFiles(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []).slice(0, max - images.length);
    e.target.value = "";
    if (!files.length) return;
    setError("");
    setBusy(files.length);
    for (const f of files) {
      try {
        const url = await uploadPhoto(f, folder);
        latest.current = [...latest.current, url];
        onChange(latest.current);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setBusy((n) => n - 1);
      }
    }
  }

  function move(i: number, d: -1 | 1) {
    const next = [...images];
    const j = i + d;
    if (j < 0 || j >= next.length) return;
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
  }

  return (
    <div>
      <ul className="grid grid-cols-3 gap-2 sm:grid-cols-4">
        {images.map((src, i) => (
          <li key={src} className="relative aspect-[4/5] overflow-hidden rounded-xl bg-petal ring-1 ring-line">
            <ProductImage src={src} alt={`Photo ${i + 1}`} sizes="160px" />
            {i === 0 && max > 1 && <span className="absolute left-1.5 top-1.5 rounded-full bg-leaf px-2 py-0.5 text-[10px] font-bold text-jasmine">Cover</span>}
            <div className="absolute inset-x-0 bottom-0 flex justify-between bg-gradient-to-t from-ink/70 to-transparent p-1">
              {max > 1 ? (
                <span className="flex">
                  <button type="button" onClick={() => move(i, -1)} disabled={i === 0 || disabled} className="grid h-8 w-8 place-items-center rounded-full text-white disabled:opacity-30" aria-label="Move earlier"><ArrowLeft className="h-4 w-4" /></button>
                  <button type="button" onClick={() => move(i, 1)} disabled={i === images.length - 1 || disabled} className="grid h-8 w-8 place-items-center rounded-full text-white disabled:opacity-30" aria-label="Move later"><ArrowRight className="h-4 w-4" /></button>
                </span>
              ) : <span />}
              <button type="button" onClick={() => onChange(images.filter((_, j) => j !== i))} disabled={disabled} className="grid h-8 w-8 place-items-center rounded-full text-white" aria-label="Remove photo"><Trash2 className="h-4 w-4" /></button>
            </div>
          </li>
        ))}
        {Array.from({ length: busy }).map((_, i) => (
          <li key={`b${i}`} className="grid aspect-[4/5] place-items-center rounded-xl bg-petal ring-1 ring-line">
            <LoaderCircle className="h-6 w-6 animate-spin text-muted" />
          </li>
        ))}
        {images.length + busy < max && (
          <li>
            <button
              type="button"
              disabled={disabled}
              onClick={() => ref.current?.click()}
              className="flex aspect-[4/5] w-full flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-line bg-white text-sm font-semibold text-leaf hover:border-leaf/50 disabled:opacity-50"
            >
              <ImagePlus className="h-6 w-6" />
              {images.length ? "Add photo" : "Add photos"}
            </button>
          </li>
        )}
      </ul>
      <input ref={ref} type="file" accept="image/*" multiple={max > 1} className="hidden" onChange={onFiles} />
      {error && <p role="alert" className="mt-2 text-sm text-kumkum">{error}</p>}
    </div>
  );
}
