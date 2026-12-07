import Link from "next/link";
import { Plus } from "lucide-react";
import { dashboardStats } from "@/lib/admin-data";
import { formatDate, formatPrice } from "@/lib/format";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { ProductImage } from "@/components/ProductImage";

export const metadata = { title: "Overview" };

export default async function AdminHome() {
  const s = await dashboardStats();
  const noPhotos = s.products.filter((p) => p.active && !p.images.length).length;

  const tiles = [
    { label: "New enquiries", value: s.newEnquiries, href: "/admin/enquiries?status=new", tone: s.newEnquiries ? "text-kumkum" : "text-ink" },
    { label: "Enquiries, last 7 days", value: s.weekEnquiries, href: "/admin/enquiries", tone: "text-ink" },
    { label: "Enquiry value, 7 days", value: formatPrice(s.weekValue), href: "/admin/enquiries", tone: "text-ink" },
    { label: "Products in shop", value: s.live, href: "/admin/products", tone: "text-ink" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between gap-4">
        <h1 className="font-display text-2xl text-leaf sm:text-3xl">Overview</h1>
        <Link href="/admin/products/new" className="btn-primary h-11"><Plus className="h-5 w-5" /> Add product</Link>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {tiles.map((t) => (
          <Link key={t.label} href={t.href} className="rounded-2xl border border-line bg-white p-4 transition hover:border-leaf/40">
            <p className={`text-2xl font-extrabold tabular-nums sm:text-3xl ${t.tone}`}>{t.value}</p>
            <p className="mt-1 text-sm text-muted">{t.label}</p>
          </Link>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <section className="rounded-2xl border border-line bg-white">
          <div className="flex items-center justify-between border-b border-line px-4 py-3">
            <h2 className="font-bold">Latest enquiries</h2>
            <Link href="/admin/enquiries" className="text-sm font-semibold text-leaf">See all</Link>
          </div>
          {s.recent.length ? (
            <ul className="divide-y divide-line">
              {s.recent.map((e) => (
                <li key={e.id}>
                  <Link href={`/admin/enquiries?q=${e.code}`} className="flex items-center gap-3 px-4 py-3 hover:bg-petal/60">
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-semibold">{e.customer.name} <span className="font-normal text-muted">· {e.items.length} item{e.items.length === 1 ? "" : "s"}</span></p>
                      <p className="text-xs text-muted">{e.code} · {formatDate(e.createdAt, true)}</p>
                    </div>
                    <span className="font-bold tabular-nums">{formatPrice(e.total)}</span>
                    <StatusBadge status={e.status} />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-4 py-8 text-center text-sm text-muted">When a customer sends a WhatsApp enquiry from the shop, it appears here.</p>
          )}
        </section>

        <section className="rounded-2xl border border-line bg-white">
          <div className="flex items-center justify-between border-b border-line px-4 py-3">
            <h2 className="font-bold">Running low</h2>
            <Link href="/admin/products" className="text-sm font-semibold text-leaf">Update stock</Link>
          </div>
          {s.lowStock.length ? (
            <ul className="divide-y divide-line">
              {s.lowStock.slice(0, 6).map((p) => (
                <li key={p.id}>
                  <Link href={`/admin/products/${p.id}`} className="flex items-center gap-3 px-4 py-2.5 hover:bg-petal/60">
                    <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg"><ProductImage src={p.images[0]} alt={p.name} sizes="40px" /></span>
                    <span className="min-w-0 flex-1 truncate text-sm font-semibold">{p.name}</span>
                    <span className={`text-sm font-bold ${p.stock <= 0 ? "text-kumkum" : "text-[#8a5a00]"}`}>{p.stock <= 0 ? "Sold out" : `${p.stock} left`}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-4 py-8 text-center text-sm text-muted">All products have more than 5 in stock.</p>
          )}
          {noPhotos > 0 && (
            <p className="border-t border-line px-4 py-3 text-sm text-muted">
              {noPhotos} product{noPhotos === 1 ? " has" : "s have"} no photo yet. <Link href="/admin/products?filter=nophoto" className="font-semibold text-leaf">Add photos</Link>
            </p>
          )}
        </section>
      </div>
    </div>
  );
}
