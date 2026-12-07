"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronLeft, LoaderCircle, Minus, Plus, Trash2, CircleCheck } from "lucide-react";
import { ProductImage } from "../ProductImage";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { cart, cartCount, cartTotal, useCart } from "./cart";
import { formatPrice } from "@/lib/format";

type Customer = { name: string; phone: string; neededOn: string; area: string; notes: string };
const DETAILS_KEY = "vf-details-v1";
const empty: Customer = { name: "", phone: "", neededOn: "", area: "", notes: "" };

function todayISO() {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
}

export function CartView({ deliveryNote }: { deliveryNote: string }) {
  const lines = useCart();
  const [c, setC] = useState<Customer>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Customer, string>>>({});
  const [sending, setSending] = useState(false);
  const [serverError, setServerError] = useState("");
  const [sent, setSent] = useState<{ code: string; url: string; total: number } | null>(null);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(DETAILS_KEY) || "null");
      if (saved) setC({ ...empty, ...saved, neededOn: "", notes: "" });
    } catch {}
  }, []);

  const set = (k: keyof Customer) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setC((x) => ({ ...x, [k]: e.target.value }));
    if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }));
  };

  function validate() {
    const e: typeof errors = {};
    if (c.name.trim().length < 2) e.name = "Enter your name so we know who to reply to.";
    const digits = c.phone.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 13) e.phone = "Enter a 10-digit mobile number.";
    setErrors(e);
    if (Object.keys(e).length) {
      document.getElementById(`f-${Object.keys(e)[0]}`)?.focus();
      return false;
    }
    return true;
  }

  async function send(ev: React.FormEvent) {
    ev.preventDefault();
    if (!validate()) return;
    setSending(true);
    setServerError("");
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: lines.map((l) => ({ productId: l.productId, option: l.option, qty: l.qty })),
          customer: c,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Couldn't send your enquiry.");
      try {
        localStorage.setItem(DETAILS_KEY, JSON.stringify({ name: c.name, phone: c.phone, area: c.area }));
      } catch {}
      setSent({ code: data.code, url: data.whatsappUrl, total: data.total });
      cart.clear();
      window.scrollTo({ top: 0 });
      // On phones, hand straight over to the WhatsApp app
      if (window.matchMedia("(pointer: coarse)").matches) window.location.href = data.whatsappUrl;
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "Couldn't send your enquiry. Check your connection and try again.");
    } finally {
      setSending(false);
    }
  }

  if (sent) {
    return (
      <div className="container-page max-w-lg pt-10 text-center">
        <CircleCheck className="mx-auto h-14 w-14 text-leaf" strokeWidth={1.6} />
        <h1 className="mt-4 font-display text-3xl text-leaf">Enquiry ready to send</h1>
        <p className="mt-2 text-[15px] text-ink/75">
          Your reference is <strong className="text-ink">{sent.code}</strong>. Send the WhatsApp message so we can confirm today&apos;s price and delivery.
        </p>
        <a href={sent.url} target="_blank" rel="noopener" className="btn-primary mt-6 w-full">
          <WhatsAppIcon className="h-5 w-5" /> Open WhatsApp and send
        </a>
        <Link href="/shop" className="btn-ghost mt-3 w-full">Continue browsing</Link>
      </div>
    );
  }

  if (!lines.length) {
    return (
      <div className="container-page max-w-lg pt-14 text-center">
        <svg viewBox="0 0 120 80" className="mx-auto h-20 w-32" aria-hidden>
          <path d="M10 10 Q60 90 110 10" fill="none" stroke="#e7dcc4" strokeWidth="10" strokeLinecap="round" strokeDasharray="1 14" />
        </svg>
        <h1 className="mt-4 font-display text-3xl text-leaf">Your cart is empty</h1>
        <p className="mt-2 text-[15px] text-muted">Add the flowers you need and send them to us as one WhatsApp enquiry.</p>
        <Link href="/shop" className="btn-primary mt-6">Browse flowers</Link>
      </div>
    );
  }

  const total = cartTotal(lines);
  const count = cartCount(lines);

  return (
    <form onSubmit={send} noValidate className="container-page pt-4 pb-[calc(96px+env(safe-area-inset-bottom))] lg:pb-0">
      <Link href="/shop" className="inline-flex items-center gap-1 text-sm font-semibold text-leaf">
        <ChevronLeft className="h-4 w-4" /> Keep shopping
      </Link>
      <h1 className="mt-3 font-display text-3xl text-leaf sm:text-4xl">Your cart</h1>
      <p className="text-[15px] text-muted">{count} item{count === 1 ? "" : "s"} · review and send as a WhatsApp enquiry</p>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_400px] lg:items-start">
        <div className="space-y-8">
          <ul className="divide-y divide-line rounded-2xl border border-line bg-white">
            {lines.map((l) => (
              <li key={l.key} className="flex gap-3 p-3 sm:p-4">
                <Link href={`/product/${l.slug}`} className="relative h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-petal">
                  <ProductImage src={l.image} alt={l.name} sizes="80px" />
                </Link>
                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <Link href={`/product/${l.slug}`} className="line-clamp-2 text-[15px] font-semibold leading-snug text-ink">{l.name}</Link>
                      <p className="mt-0.5 text-[13px] text-muted">
                        {l.option ? `${l.option} · ` : ""}
                        {formatPrice(l.price)} {l.unit}
                      </p>
                    </div>
                    <button type="button" onClick={() => cart.remove(l.key)} className="-mr-1 -mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-full text-muted hover:bg-petal hover:text-kumkum" aria-label={`Remove ${l.name}`}>
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="mt-auto flex items-center justify-between pt-2">
                    <div className="flex h-10 items-center rounded-full border border-line">
                      <button type="button" onClick={() => cart.setQty(l.key, l.qty - 1)} className="grid h-10 w-10 place-items-center text-ink active:scale-90" aria-label="Decrease quantity">
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="w-6 text-center font-bold tabular-nums">{l.qty}</span>
                      <button type="button" onClick={() => cart.setQty(l.key, l.qty + 1)} className="grid h-10 w-10 place-items-center text-ink active:scale-90" aria-label="Increase quantity">
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                    <span className="font-bold text-ink">{formatPrice(l.price * l.qty)}</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <fieldset className="rounded-2xl border border-line bg-white p-4 sm:p-6">
            <legend className="px-1 font-display text-xl text-leaf">Your details</legend>
            <p className="mb-5 text-sm text-muted">We use these only to reply to your enquiry.</p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="f-name" className="label">Name</label>
                <input id="f-name" className="field" autoComplete="name" value={c.name} onChange={set("name")} aria-invalid={!!errors.name} aria-describedby="e-name" />
                {errors.name && <p id="e-name" className="mt-1.5 text-sm text-kumkum">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="f-phone" className="label">Mobile number</label>
                <input id="f-phone" className="field" type="tel" inputMode="tel" autoComplete="tel" placeholder="98765 43210" value={c.phone} onChange={set("phone")} aria-invalid={!!errors.phone} aria-describedby="e-phone" />
                {errors.phone && <p id="e-phone" className="mt-1.5 text-sm text-kumkum">{errors.phone}</p>}
              </div>
              <div>
                <label htmlFor="f-neededOn" className="label">Needed on <span className="font-normal text-muted">(optional)</span></label>
                <input id="f-neededOn" className="field" type="date" min={todayISO()} value={c.neededOn} onChange={set("neededOn")} />
              </div>
              <div>
                <label htmlFor="f-area" className="label">Delivery area or pickup <span className="font-normal text-muted">(optional)</span></label>
                <input id="f-area" className="field" autoComplete="address-level3" placeholder="Area / landmark, or “pickup”" value={c.area} onChange={set("area")} />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="f-notes" className="label">Notes <span className="font-normal text-muted">(optional)</span></label>
                <textarea id="f-notes" rows={3} className="field h-auto py-3" placeholder="Colours, length, muhurtham time, anything we should know" value={c.notes} onChange={set("notes")} />
              </div>
            </div>
          </fieldset>
        </div>

        <aside className="rounded-2xl bg-petal p-5 lg:sticky lg:top-24">
          <h2 className="font-display text-xl text-leaf">Summary</h2>
          <dl className="mt-4 space-y-2 text-[15px]">
            <div className="flex justify-between"><dt className="text-ink/75">Items ({count})</dt><dd className="font-semibold">{formatPrice(total)}</dd></div>
            <div className="flex justify-between"><dt className="text-ink/75">Delivery</dt><dd className="text-ink/75">Confirmed on WhatsApp</dd></div>
            <div className="flex justify-between border-t border-line pt-3 text-lg"><dt className="font-bold">Estimated total</dt><dd className="font-extrabold">{formatPrice(total)}</dd></div>
          </dl>
          <p className="mt-3 text-[13px] leading-relaxed text-muted">{deliveryNote} Nothing is charged now.</p>
          {serverError && <p role="alert" className="mt-3 rounded-xl bg-kumkum-soft px-3 py-2 text-sm text-kumkum">{serverError}</p>}
          <button type="submit" disabled={sending} className="btn-primary mt-5 hidden w-full lg:inline-flex">
            {sending ? <LoaderCircle className="h-5 w-5 animate-spin" /> : <WhatsAppIcon className="h-5 w-5" />}
            Send enquiry on WhatsApp
          </button>
        </aside>
      </div>

      {/* Phone / tablet action bar */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-jasmine/95 px-4 pt-3 pb-[calc(12px+env(safe-area-inset-bottom))] backdrop-blur-md lg:hidden">
        <div className="mx-auto flex max-w-2xl items-center gap-3">
          <div className="shrink-0">
            <p className="text-xs text-muted">Estimated</p>
            <p className="text-lg font-extrabold leading-tight">{formatPrice(total)}</p>
          </div>
          <button type="submit" disabled={sending} className="btn-primary flex-1">
            {sending ? <LoaderCircle className="h-5 w-5 animate-spin" /> : <WhatsAppIcon className="h-5 w-5" />}
            Send enquiry
          </button>
        </div>
      </div>
    </form>
  );
}
