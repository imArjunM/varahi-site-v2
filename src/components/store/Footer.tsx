import Link from "next/link";
import { Clock, MapPin, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { Thoranam } from "../brand/Thoranam";
import { whatsappLink } from "@/lib/whatsapp";
import type { Category, Settings } from "@/lib/types";

export function Footer({ settings, categories }: { settings: Settings; categories: Category[] }) {
  return (
    <footer id="contact" className="mt-20 bg-petal">
      <Thoranam animate={false} className="opacity-90" />
      <div className="container-page grid gap-10 py-12 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <Logo name={settings.storeName} size="lg" />
          {settings.tagline && <p className="mt-2 text-[12px] font-bold uppercase tracking-[0.18em] text-gold">{settings.tagline}</p>}
          <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-muted">{settings.deliveryNote}</p>
          <a href={whatsappLink(settings.whatsapp)} target="_blank" rel="noopener" className="btn-primary mt-6">
            <WhatsAppIcon className="h-5 w-5" /> Chat on WhatsApp
          </a>
        </div>
        <div>
          <h2 className="font-display text-xl text-leaf">Shop</h2>
          <ul className="mt-4 space-y-2.5 text-[15px]">
            {categories.map((c) => (
              <li key={c.id}>
                <Link href={`/category/${c.slug}`} className="text-ink/80 hover:text-leaf">{c.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-xl text-leaf">Visit or call</h2>
          <ul className="mt-4 space-y-3 text-[15px] text-ink/80">
            {settings.phone && (
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-leaf" />
                <a href={`tel:${settings.phone.replace(/\s/g, "")}`} className="hover:text-leaf">{settings.phone}</a>
              </li>
            )}
            {(settings.address || settings.city) && (
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-leaf" />
                <span>{[settings.address, settings.city].filter(Boolean).join(", ")}</span>
              </li>
            )}
            {settings.hours && (
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-leaf" />
                <span>{settings.hours}</span>
              </li>
            )}
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <p className="container-page py-5 text-sm text-muted">
          © {new Date().getFullYear()} {settings.storeName}. Prices may change with the daily flower market; we confirm the final price on WhatsApp.
          <Link href="/admin" className="ml-2 font-semibold text-leaf underline-offset-4 hover:underline">Shop admin</Link>
        </p>
      </div>
    </footer>
  );
}
