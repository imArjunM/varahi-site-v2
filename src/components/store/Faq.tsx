import { ChevronDown } from "lucide-react";

export type FaqItem = { q: string; a: string };

export function Faq({ items }: { items: FaqItem[] }) {
  return (
    <div className="divide-y divide-line rounded-2xl border border-line bg-white">
      {items.map((f) => (
        <details key={f.q} className="group px-5 [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-[15px] font-semibold text-ink">
            {f.q}
            <ChevronDown className="h-5 w-5 shrink-0 text-muted transition-transform group-open:rotate-180" />
          </summary>
          <p className="pb-5 text-[15px] leading-relaxed text-ink/75">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function faqItems(deliveryNote: string): FaqItem[] {
  return [
    {
      q: "How do I order?",
      a: "Add the flowers you need to your cart, enter your name, date and area, and tap “Send enquiry on WhatsApp”. Your cart arrives in our WhatsApp as a ready message and we reply to confirm availability, final price and delivery.",
    },
    {
      q: "Are the prices on the site final?",
      a: "They are today's prices. Flower rates move with the daily market, especially in wedding and festival season, so we confirm the final amount on WhatsApp before you pay.",
    },
    {
      q: "How early should I order?",
      a: deliveryNote || "Daily garlands and jasmine can usually be done the same day. For weddings and large quantities, please order at least two days ahead.",
    },
    {
      q: "Can I ask for a custom design or colour?",
      a: "Yes. Add the closest item to your cart and describe what you want in the notes, or send us a reference photo on WhatsApp.",
    },
    {
      q: "How do I pay?",
      a: "Once your order is confirmed on WhatsApp, we share the payment details there. You pay only after we confirm.",
    },
  ];
}
