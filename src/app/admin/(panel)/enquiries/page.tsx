import Link from "next/link";
import { Search } from "lucide-react";
import { adminEnquiries, adminSettings } from "@/lib/admin-data";
import { EnquiryCard } from "@/components/admin/EnquiryCard";
import { ENQUIRY_STATUSES } from "@/lib/types";

export const metadata = { title: "Enquiries" };

type SP = Promise<{ status?: string; q?: string; page?: string }>;

export default async function EnquiriesPage({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const status = sp.status ?? "all";
  const page = Math.max(1, Number(sp.page) || 1);
  const q = (sp.q ?? "").slice(0, 60);
  const limit = 25;
  const [{ items, total, counts }, settings] = await Promise.all([adminEnquiries({ status, page, q, limit }), adminSettings()]);
  const pages = Math.max(1, Math.ceil(total / limit));
  const href = (o: Record<string, string | number>) => {
    const p = new URLSearchParams();
    const merged = { status, q, page: 1, ...o };
    if (merged.status !== "all") p.set("status", String(merged.status));
    if (merged.q) p.set("q", String(merged.q));
    if (Number(merged.page) > 1) p.set("page", String(merged.page));
    const s = p.toString();
    return `/admin/enquiries${s ? `?${s}` : ""}`;
  };

  return (
    <div>
      <h1 className="font-display text-2xl text-leaf sm:text-3xl">Enquiries</h1>
      <p className="text-sm text-muted">Every cart sent to WhatsApp from the shop is saved here. Update the status as you follow up.</p>

      <form action="/admin/enquiries" className="relative mt-5">
        {status !== "all" && <input type="hidden" name="status" value={status} />}
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
        <input name="q" defaultValue={q} type="search" placeholder="Search by name, phone or VF- reference" className="field h-11 min-h-11 pl-10" />
      </form>

      <nav className="no-scrollbar -mx-4 mt-3 flex gap-2 overflow-x-auto px-4 lg:mx-0 lg:px-0" aria-label="Filter by status">
        {[{ value: "all", label: "All" }, ...ENQUIRY_STATUSES].map((s) => (
          <Link key={s.value} href={href({ status: s.value })} className="chip h-9" data-active={status === s.value}>
            {s.label} <span className="ml-1.5 opacity-60">{counts[s.value] ?? 0}</span>
          </Link>
        ))}
      </nav>

      {items.length ? (
        <ul className="mt-4 space-y-3">
          {items.map((e) => (
            <EnquiryCard key={e.id + e.status} enquiry={e} storeName={settings.storeName} defaultOpen={Boolean(q) && items.length === 1} />
          ))}
        </ul>
      ) : (
        <div className="mt-6 rounded-2xl border border-dashed border-line bg-white p-8 text-center">
          <p className="font-semibold">{q || status !== "all" ? "No enquiries match" : "No enquiries yet"}</p>
          <p className="mt-1 text-sm text-muted">{q || status !== "all" ? "Try another search or status." : "When a customer taps “Send enquiry” in their cart, it shows up here."}</p>
        </div>
      )}

      {pages > 1 && (
        <div className="mt-6 flex items-center justify-between text-sm font-semibold">
          {page > 1 ? <Link href={href({ page: page - 1 })} className="btn-ghost h-10 px-4">Newer</Link> : <span />}
          <span className="text-muted">Page {page} of {pages}</span>
          {page < pages ? <Link href={href({ page: page + 1 })} className="btn-ghost h-10 px-4">Older</Link> : <span />}
        </div>
      )}
    </div>
  );
}
