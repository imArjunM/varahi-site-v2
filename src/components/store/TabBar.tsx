"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { House, LayoutGrid, ShoppingBag } from "lucide-react";
import { useCart, cartCount } from "./cart";
import { CartBadge } from "./CartButton";
import { WhatsAppIcon } from "./WhatsAppIcon";

/** App-style bottom navigation for phones. Hidden on pages that show their
 *  own action bar (product detail, cart). */
export function TabBar({ whatsappHref }: { whatsappHref: string }) {
  const path = usePathname();
  const count = cartCount(useCart());
  if (path.startsWith("/product/") || path.startsWith("/cart")) return null;

  const tabs = [
    { href: "/", label: "Home", icon: House, active: path === "/" },
    { href: "/shop", label: "Shop", icon: LayoutGrid, active: path.startsWith("/shop") || path.startsWith("/category") },
    { href: "/cart", label: "Cart", icon: ShoppingBag, active: false, badge: count },
  ];

  return (
    <nav
      aria-label="Primary"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-jasmine/95 pb-safe backdrop-blur-md lg:hidden"
    >
      <ul className="mx-auto grid h-[64px] max-w-md grid-cols-4">
        {tabs.map(({ href, label, icon: Icon, active, badge }) => (
          <li key={href}>
            <Link
              href={href}
              aria-current={active ? "page" : undefined}
              className={`flex h-full flex-col items-center justify-center gap-1 text-[11px] font-semibold transition active:scale-95 ${active ? "text-leaf" : "text-muted"}`}
            >
              <span className={`relative grid h-8 w-14 place-items-center rounded-full transition-colors ${active ? "bg-leaf-soft" : ""}`}>
                <Icon className="h-[22px] w-[22px]" strokeWidth={active ? 2.2 : 1.8} />
                {badge !== undefined && (
                  <span className="absolute right-2 top-0">
                    <CartBadge count={badge} />
                  </span>
                )}
              </span>
              {label}
            </Link>
          </li>
        ))}
        <li>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener"
            className="flex h-full flex-col items-center justify-center gap-1 text-[11px] font-semibold text-muted active:scale-95"
          >
            <span className="grid h-8 w-14 place-items-center">
              <WhatsAppIcon className="h-[22px] w-[22px]" />
            </span>
            Chat
          </a>
        </li>
      </ul>
    </nav>
  );
}
