import { newId, store } from "@/lib/store";
import { getProducts, getSettings } from "@/lib/data";
import { fail, ok, readJson, str } from "@/lib/api";
import { buildEnquiryMessage, whatsappLink } from "@/lib/whatsapp";
import type { EnquiryItem } from "@/lib/types";

export const dynamic = "force-dynamic";

function makeCode() {
  const d = new Date(Date.now() + 5.5 * 3600 * 1000); // IST date
  const ymd = d.toISOString().slice(2, 10).replace(/-/g, "");
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `VF-${ymd}-${rand}`;
}

/** Public: records a cart enquiry and returns the WhatsApp link to send it. */
export async function POST(req: Request) {
  const body = await readJson(req);
  const rawItems = Array.isArray(body.items) ? body.items.slice(0, 50) : [];
  const c = (body.customer ?? {}) as Record<string, unknown>;

  const customer = {
    name: str(c.name, 80),
    phone: str(c.phone, 20),
    neededOn: str(c.neededOn, 10),
    area: str(c.area, 160),
    notes: str(c.notes, 600),
  };
  const digits = customer.phone.replace(/\D/g, "");
  if (customer.name.length < 2) return fail("Enter your name.");
  if (digits.length < 10 || digits.length > 13) return fail("Enter a valid mobile number.");
  if (!rawItems.length) return fail("Your cart is empty.");

  // Prices always come from the catalogue, never from the browser
  const products = await getProducts();
  const items: EnquiryItem[] = [];
  for (const raw of rawItems as Record<string, unknown>[]) {
    const p = products.find((x) => x.id === raw.productId);
    if (!p) continue;
    const qty = Math.max(1, Math.min(99, Math.floor(Number(raw.qty) || 1)));
    const optLabel = typeof raw.option === "string" ? raw.option : null;
    const opt = optLabel ? p.options.find((o) => o.label === optLabel) : null;
    items.push({
      productId: p.id,
      name: p.name,
      slug: p.slug,
      option: opt?.label ?? null,
      price: opt?.price ?? p.price,
      qty,
      image: p.images[0] ?? "",
    });
  }
  if (!items.length) return fail("The items in your cart are no longer available. Please add them again.");

  const total = items.reduce((n, i) => n + i.price * i.qty, 0);
  const settings = await getSettings();
  const code = makeCode();

  // Demo: the enquiry is kept in server memory so it shows up in the admin
  store().enquiries.unshift({
    id: newId("enq"),
    code,
    items,
    total,
    customer,
    status: "new",
    adminNote: "",
    createdAt: new Date().toISOString(),
  });

  const message = buildEnquiryMessage({ code, storeName: settings.storeName, items, total, customer });
  return ok({ code, total, whatsappUrl: whatsappLink(settings.whatsapp, message) }, 201);
}
