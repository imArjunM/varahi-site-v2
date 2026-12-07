"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, Phone, Trash2 } from "lucide-react";
import { StatusBadge } from "./StatusBadge";
import { api } from "./client";
import { WhatsAppIcon } from "../store/WhatsAppIcon";
import { formatDate, formatPrice } from "@/lib/format";
import { customerWhatsapp, whatsappLink } from "@/lib/whatsapp";
import { ENQUIRY_STATUSES, type Enquiry, type EnquiryStatus } from "@/lib/types";

export function EnquiryCard({ enquiry, storeName, defaultOpen = false }: { enquiry: Enquiry; storeName: string; defaultOpen?: boolean }) {
  const router = useRouter();
  const [e, setE] = useState(enquiry);
  const [error, setError] = useState("");

  async function update(patch: Partial<Pick<Enquiry, "status" | "adminNote">>) {
    const prev = e;
    setE({ ...e, ...patch });
    setError("");
    try {
      await api(`/api/admin/enquiries/${e.id}`, "PATCH", patch);
      if (patch.status) router.refresh();
    } catch (err) {
      setE(prev);
      setError((err as Error).message);
    }
  }

  async function remove() {
    if (!confirm(`Delete enquiry ${e.code}? This can't be undone.`)) return;
    try {
      await api(`/api/admin/enquiries/${e.id}`, "DELETE");
      router.refresh();
    } catch (err) {
      setError((err as Error).message);
    }
  }

  const firstName = e.customer.name.split(" ")[0];
  const replyText = `Hello ${firstName}, this is ${storeName} about your enquiry ${e.code}. `;
  const needed = e.customer.neededOn
    ? new Date(e.customer.neededOn + "T00:00:00").toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" })
    : "";

  return (
    <li className={`rounded-2xl border bg-white ${e.status === "new" ? "border-kumkum/30" : "border-line"}`}>
      <details open={defaultOpen} className="group">
        <summary className="flex cursor-pointer list-none items-start gap-3 p-4 [&::-webkit-details-marker]:hidden">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-bold">{e.customer.name}</p>
              <StatusBadge status={e.status} />
            </div>
            <p className="mt-0.5 text-sm text-muted">
              {e.code} · {formatDate(e.createdAt, true)}
            </p>
            <p className="mt-1 text-sm text-ink/80">
              {e.items.length} item{e.items.length === 1 ? "" : "s"}
              {needed && <> · needed <strong className="text-ink">{needed}</strong></>}
              {e.customer.area && <> · {e.customer.area}</>}
            </p>
          </div>
          <div className="flex flex-col items-end gap-1">
            <span className="font-extrabold tabular-nums">{formatPrice(e.total)}</span>
            <ChevronDown className="h-5 w-5 text-muted transition-transform group-open:rotate-180" />
          </div>
        </summary>

        <div className="space-y-4 border-t border-line p-4">
          <ul className="space-y-1.5 text-sm">
            {e.items.map((it, i) => (
              <li key={i} className="flex justify-between gap-3">
                <span>
                  {it.name}
                  {it.option && <span className="text-muted"> ({it.option})</span>} <span className="text-muted">× {it.qty}</span>
                </span>
                <span className="font-semibold tabular-nums">{formatPrice(it.price * it.qty)}</span>
              </li>
            ))}
          </ul>
          {e.customer.notes && (
            <p className="rounded-xl bg-petal px-3 py-2 text-sm"><strong>Customer note:</strong> {e.customer.notes}</p>
          )}

          <div className="flex flex-wrap gap-2">
            <a href={whatsappLink(customerWhatsapp(e.customer.phone), replyText)} target="_blank" rel="noopener" className="btn-primary h-10 px-4 text-sm">
              <WhatsAppIcon className="h-4 w-4" /> Reply on WhatsApp
            </a>
            <a href={`tel:${e.customer.phone.replace(/\s/g, "")}`} className="btn-ghost h-10 px-4 text-sm">
              <Phone className="h-4 w-4" /> {e.customer.phone}
            </a>
          </div>

          <div className="grid gap-3 sm:grid-cols-[180px_1fr]">
            <label>
              <span className="label">Status</span>
              <select className="field h-11 min-h-11" value={e.status} onChange={(ev) => update({ status: ev.target.value as EnquiryStatus })}>
                {ENQUIRY_STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
              </select>
            </label>
            <label>
              <span className="label">Private note</span>
              <input className="field h-11 min-h-11" defaultValue={e.adminNote} placeholder="Advance paid, delivery time…" onBlur={(ev) => ev.target.value !== e.adminNote && update({ adminNote: ev.target.value })} />
            </label>
          </div>
          {error && <p role="alert" className="text-sm text-kumkum">{error}</p>}
          <button type="button" onClick={remove} className="inline-flex items-center gap-1.5 text-sm font-semibold text-kumkum">
            <Trash2 className="h-4 w-4" /> Delete enquiry
          </button>
        </div>
      </details>
    </li>
  );
}
