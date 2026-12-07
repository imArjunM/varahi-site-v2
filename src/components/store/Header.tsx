import Link from "next/link";
import { Search } from "lucide-react";
import { Logo } from "./Logo";
import { CartButton } from "./CartButton";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { whatsappLink } from "@/lib/whatsapp";
import type { Settings } from "@/lib/types";

export function Header({ settings }: { settings: Settings }) {
  return (
    <>
      {settings.announcement && (
        <div className="bg-leaf pt-safe text-center text-[13px] font-medium text-jasmine">
          <p className="container-page py-2">{settings.announcement}</p>
        </div>
      )}
      <header className="sticky top-0 z-40 border-b border-line/70 bg-jasmine/90 backdrop-blur-md">
        <div className="container-page flex h-16 items-center sm:h-[72px] justify-between gap-4">
          <Logo name={settings.storeName} />
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            <Link href="/" className="rounded-full px-4 py-2 text-[15px] font-semibold text-ink hover:bg-petal">Home</Link>
            <Link href="/shop" className="rounded-full px-4 py-2 text-[15px] font-semibold text-ink hover:bg-petal">Shop all</Link>
            <Link href="/#how-to-order" className="rounded-full px-4 py-2 text-[15px] font-semibold text-ink hover:bg-petal">How to order</Link>
            <Link href="/#contact" className="rounded-full px-4 py-2 text-[15px] font-semibold text-ink hover:bg-petal">Contact</Link>
          </nav>
          <div className="flex items-center gap-1.5">
            <Link href="/shop?search=1" aria-label="Search flowers" className="grid h-11 w-11 place-items-center rounded-full text-ink hover:bg-petal">
              <Search className="h-5 w-5" strokeWidth={1.9} />
            </Link>
            <a
              href={whatsappLink(settings.whatsapp)}
              target="_blank"
              rel="noopener"
              aria-label="Chat with us on WhatsApp"
              className="grid h-11 w-11 place-items-center rounded-full text-leaf hover:bg-petal lg:hidden"
            >
              <WhatsAppIcon className="h-5 w-5" />
            </a>
            <div className="hidden lg:block">
              <CartButton />
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
