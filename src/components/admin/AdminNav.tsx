"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ExternalLink, Inbox, LayoutDashboard, LogOut, Package, Settings, Tags } from "lucide-react";

const items = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/enquiries", label: "Enquiries", icon: Inbox },
  { href: "/admin/categories", label: "Categories", icon: Tags },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export function AdminNav({ newCount, storeName }: { newCount: number; storeName: string }) {
  const path = usePathname();
  const router = useRouter();
  const isActive = (href: string) => (href === "/admin" ? path === "/admin" : path.startsWith(href));

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.replace("/admin/login");
  }

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 hidden w-60 flex-col border-r border-line bg-white px-4 py-6 lg:flex">
        <Link href="/admin" className="flex items-center gap-2 px-2">
          <span className="leading-tight">
            <span className="block font-display text-[22px] font-bold leading-none"><span className="text-maroon">{storeName.split(" ")[0]}</span> <span className="text-leaf">{storeName.split(" ").slice(1).join(" ")}</span></span>
            <span className="mt-1.5 block text-xs text-muted">Shop admin</span>
          </span>
        </Link>
        <nav className="mt-8 flex flex-col gap-1" aria-label="Admin">
          {items.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] font-semibold transition ${isActive(href) ? "bg-leaf text-jasmine" : "text-ink/80 hover:bg-petal"}`}
            >
              <Icon className="h-5 w-5" strokeWidth={1.9} />
              {label}
              {href === "/admin/enquiries" && newCount > 0 && (
                <span className="ml-auto rounded-full bg-kumkum px-2 py-0.5 text-xs font-bold text-white">{newCount}</span>
              )}
            </Link>
          ))}
        </nav>
        <div className="mt-auto flex flex-col gap-1">
          <a href="/" target="_blank" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-ink/70 hover:bg-petal">
            <ExternalLink className="h-4 w-4" /> View shop
          </a>
          <button onClick={logout} className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-ink/70 hover:bg-petal">
            <LogOut className="h-4 w-4" /> Sign out
          </button>
        </div>
      </aside>

      {/* Phone top bar */}
      <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b border-line bg-white/95 px-4 backdrop-blur lg:hidden">
        <Link href="/admin" className="flex items-center gap-2">
          <span className="font-display text-[20px] font-bold leading-none"><span className="text-maroon">{storeName.split(" ")[0]}</span> <span className="text-leaf">{storeName.split(" ").slice(1).join(" ")}</span></span>
          <span className="rounded-full bg-petal px-2 py-0.5 text-[11px] font-semibold text-muted">Admin</span>
        </Link>
        <div className="flex items-center gap-1">
          <a href="/" target="_blank" className="grid h-10 w-10 place-items-center rounded-full text-ink/70" aria-label="View shop"><ExternalLink className="h-5 w-5" /></a>
          <button onClick={logout} className="grid h-10 w-10 place-items-center rounded-full text-ink/70" aria-label="Sign out"><LogOut className="h-5 w-5" /></button>
        </div>
      </header>

      {/* Phone bottom tabs */}
      <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white pb-safe lg:hidden" aria-label="Admin">
        <ul className="grid h-16 grid-cols-5">
          {items.map(({ href, label, icon: Icon }) => (
            <li key={href}>
              <Link href={href} className={`relative flex h-full flex-col items-center justify-center gap-1 text-[10.5px] font-semibold ${isActive(href) ? "text-leaf" : "text-muted"}`}>
                <span className={`grid h-7 w-12 place-items-center rounded-full ${isActive(href) ? "bg-leaf-soft" : ""}`}>
                  <Icon className="h-5 w-5" strokeWidth={isActive(href) ? 2.2 : 1.8} />
                </span>
                {label}
                {href === "/admin/enquiries" && newCount > 0 && (
                  <span className="absolute right-[calc(50%-22px)] top-1.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-kumkum px-1 text-[10px] font-bold text-white">{newCount}</span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
