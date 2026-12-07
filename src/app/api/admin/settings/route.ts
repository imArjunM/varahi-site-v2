import { fail, ok, readJson, refreshSettings, str } from "@/lib/api";
import { store } from "@/lib/store";
import { digitsOnly } from "@/lib/format";
import type { Settings } from "@/lib/types";

export async function PUT(req: Request) {
  const b = await readJson(req);
  const s: Settings = {
    storeName: str(b.storeName, 60),
    tagline: str(b.tagline, 120),
    whatsapp: digitsOnly(str(b.whatsapp, 20)),
    phone: str(b.phone, 30),
    email: str(b.email, 120),
    address: str(b.address, 240),
    city: str(b.city, 60),
    hours: str(b.hours, 120),
    deliveryNote: str(b.deliveryNote, 300),
    announcement: str(b.announcement, 160),
  };
  if (!s.storeName) return fail("Store name can't be empty.");
  if (s.whatsapp.length < 11) return fail("Enter the WhatsApp number with country code, e.g. 919876543210.");
  store().settings = s;
  refreshSettings();
  return ok(s);
}
