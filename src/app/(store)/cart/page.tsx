import type { Metadata } from "next";
import { CartView } from "@/components/store/CartView";
import { getSettings } from "@/lib/data";

export const metadata: Metadata = {
  title: "Your cart",
  robots: { index: false, follow: true },
  alternates: { canonical: "/cart" },
};

export default async function CartPage() {
  const settings = await getSettings();
  return <CartView deliveryNote={settings.deliveryNote} />;
}
