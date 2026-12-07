"use client";

import { useState } from "react";
import { LoaderCircle } from "lucide-react";
import { api } from "./client";
import type { Settings } from "@/lib/types";

const fields: { k: keyof Settings; label: string; hint?: string; type?: string; area?: boolean }[] = [
  { k: "storeName", label: "Shop name", hint: "First word shows in maroon, the rest in green, e.g. “Varahi Flowers”." },
  { k: "tagline", label: "Tagline", hint: "Shown under the name in the footer and on social share images." },
  { k: "whatsapp", label: "WhatsApp number for enquiries", hint: "With country code, digits only. e.g. 919876543210", type: "tel" },
  { k: "phone", label: "Phone number shown on site", type: "tel" },
  { k: "email", label: "Email", type: "email" },
  { k: "city", label: "City", hint: "Used in Google titles, e.g. “Pooja flowers, garlands & bouquets in Chennai”." },
  { k: "address", label: "Shop address", area: true },
  { k: "hours", label: "Opening hours" },
  { k: "deliveryNote", label: "Delivery and ordering note", hint: "Shown on product pages, the cart and in the FAQ.", area: true },
  { k: "announcement", label: "Announcement bar", hint: "Short message at the top of every page. Leave empty to hide." },
];

export function SettingsForm({ settings, readOnly }: { settings: Settings; readOnly: boolean }) {
  const [s, setS] = useState(settings);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    try {
      const saved = await api<Settings>("/api/admin/settings", "PUT", s);
      setS(saved);
      setMsg({ ok: true, text: "Saved. The shop updates right away." });
    } catch (err) {
      setMsg({ ok: false, text: (err as Error).message });
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="mt-5 space-y-4 rounded-2xl border border-line bg-white p-4 sm:p-6">
      {fields.map((f) => (
        <div key={f.k}>
          <label htmlFor={f.k} className="label">{f.label}</label>
          {f.area ? (
            <textarea id={f.k} rows={2} className="field h-auto py-3" value={s[f.k]} onChange={(e) => setS({ ...s, [f.k]: e.target.value })} />
          ) : (
            <input id={f.k} type={f.type ?? "text"} className="field" value={s[f.k]} onChange={(e) => setS({ ...s, [f.k]: e.target.value })} />
          )}
          {f.hint && <p className="mt-1 text-xs text-muted">{f.hint}</p>}
        </div>
      ))}
      <div className="flex items-center gap-3 pt-2">
        <button disabled={busy || readOnly} className="btn-primary h-11">
          {busy && <LoaderCircle className="h-4 w-4 animate-spin" />} Save settings
        </button>
        {msg && <p role={msg.ok ? "status" : "alert"} className={`text-sm font-semibold ${msg.ok ? "text-leaf" : "text-kumkum"}`}>{msg.text}</p>}
      </div>
    </form>
  );
}
