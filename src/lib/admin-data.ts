import "server-only";
import { store } from "./store";
import type { Category, Enquiry, Product, Settings } from "./types";

/* Admin reads are never cached: they always show the current demo store. */

export async function adminCategories(): Promise<Category[]> {
  return [...store().categories].sort((a, b) => a.order - b.order || a.name.localeCompare(b.name));
}

export async function adminProducts(): Promise<Product[]> {
  return [...store().products].sort((a, b) => +new Date(b.updatedAt) - +new Date(a.updatedAt));
}

export async function adminProduct(id: string): Promise<Product | null> {
  return store().products.find((p) => p.id === id) ?? null;
}

export async function adminSettings(): Promise<Settings> {
  return { ...store().settings };
}

export async function newEnquiryCount() {
  return store().enquiries.filter((e) => e.status === "new").length;
}

export async function adminEnquiries(opts: { status?: string; page?: number; q?: string; limit?: number } = {}) {
  const all = [...store().enquiries].sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
  const counts: Record<string, number> = { all: all.length };
  all.forEach((e) => (counts[e.status] = (counts[e.status] ?? 0) + 1));

  const q = (opts.q ?? "").toLowerCase();
  const filtered = all.filter(
    (e) =>
      (!opts.status || opts.status === "all" || e.status === opts.status) &&
      (!q || e.code.toLowerCase().includes(q) || e.customer.name.toLowerCase().includes(q) || e.customer.phone.replace(/\D/g, "").includes(q.replace(/\D/g, "") || "\u0000")),
  );
  const limit = opts.limit ?? 25;
  const page = Math.max(1, opts.page ?? 1);
  return { items: filtered.slice((page - 1) * limit, page * limit), total: filtered.length, counts };
}

export async function dashboardStats() {
  const [products, categories] = await Promise.all([adminProducts(), adminCategories()]);
  const enquiries: Enquiry[] = [...store().enquiries].sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
  const since = Date.now() - 7 * 864e5;
  const week = enquiries.filter((e) => +new Date(e.createdAt) >= since);
  return {
    products,
    categories,
    live: products.filter((p) => p.active).length,
    lowStock: products.filter((p) => p.active && p.stock <= 5).sort((a, b) => a.stock - b.stock),
    newEnquiries: enquiries.filter((e) => e.status === "new").length,
    weekEnquiries: week.length,
    weekValue: week.reduce((n, e) => n + e.total, 0),
    recent: enquiries.slice(0, 6),
  };
}
