import { formatPrice, digitsOnly } from "./format";
import type { EnquiryItem } from "./types";

type Customer = { name: string; phone: string; neededOn: string; area: string; notes: string };

export function buildEnquiryMessage(opts: {
  code: string;
  storeName: string;
  items: EnquiryItem[];
  total: number;
  customer: Customer;
}) {
  const { code, items, total, customer } = opts;
  const lines = [
    `Hello ${opts.storeName}, I'd like to order these flowers.`,
    `Enquiry ref: *${code}*`,
    "",
    ...items.map(
      (it, i) =>
        `${i + 1}. ${it.name}${it.option ? ` (${it.option})` : ""} × ${it.qty} = ${formatPrice(it.price * it.qty)}`,
    ),
    "",
    `*Estimated total: ${formatPrice(total)}*`,
    "",
    `Name: ${customer.name}`,
    `Phone: ${customer.phone}`,
  ];
  if (customer.neededOn) lines.push(`Needed on: ${formatNeeded(customer.neededOn)}`);
  if (customer.area) lines.push(`Delivery / pickup: ${customer.area}`);
  if (customer.notes) lines.push(`Notes: ${customer.notes}`);
  lines.push("", "Please confirm availability and final price.");
  return lines.join("\n");
}

function formatNeeded(v: string) {
  const d = new Date(v + "T00:00:00");
  if (isNaN(+d)) return v;
  return d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
}

export function whatsappLink(number: string, text?: string) {
  const n = digitsOnly(number);
  return `https://wa.me/${n}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}

/** Customer phone → wa.me number (assumes India when 10 digits). */
export function customerWhatsapp(phone: string) {
  const d = digitsOnly(phone);
  return d.length === 10 ? `91${d}` : d;
}
