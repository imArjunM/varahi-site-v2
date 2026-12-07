import Link from "next/link";
import Image from "next/image";
import { BadgeCheck, HandHeart, Sunrise, Truck } from "lucide-react";
import banner from "../../../public/images/varahi-banner.jpg";
import { CategoryRail } from "@/components/store/CategoryRail";
import { ProductCard } from "@/components/store/ProductCard";
import { Faq, faqItems } from "@/components/store/Faq";
import { WhatsAppIcon } from "@/components/store/WhatsAppIcon";
import { JsonLd } from "@/components/JsonLd";
import { getCategories, getProducts, getSettings } from "@/lib/data";
import { whatsappLink } from "@/lib/whatsapp";

export const revalidate = 3600;

export default async function HomePage() {
  const [settings, categories, products] = await Promise.all([getSettings(), getCategories(), getProducts()]);
  const featured = products.filter((p) => p.featured).slice(0, 8);
  const popular = featured.length >= 4 ? featured : products.slice(0, 8);
  const latest = [...products]
    .filter((p) => !popular.includes(p))
    .sort((a, b) => +new Date(b.updatedAt) - +new Date(a.updatedAt))
    .slice(0, 8);
  const faqs = faqItems(settings.deliveryNote);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />

      {/* Hero: the shop banner, then a short intro with actions */}
      <section aria-labelledby="hero-h">
        <div className="container-page px-0 pt-0 sm:px-6 sm:pt-5">
          <a
            href={whatsappLink(settings.whatsapp, "Hello Varahi Flowers! I'd like to place an order.")}
            target="_blank"
            rel="noopener"
            className="block overflow-hidden bg-petal shadow-[0_10px_30px_-12px_rgba(80,20,10,0.35)] sm:rounded-2xl sm:ring-1 sm:ring-gold/40"
          >
            <Image
              src={banner}
              alt={`${settings.storeName}: divine flowers for every special moment. Pooja flowers, garlands, weddings, bouquets and events. Order on WhatsApp.`}
              priority
              placeholder="blur"
              sizes="(min-width: 1152px) 1104px, 100vw"
              className="h-auto w-full"
            />
          </a>
        </div>
        <div className="container-page mt-6 grid gap-6 lg:mt-8 lg:grid-cols-[1.15fr_1fr] lg:items-center">
          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-gold">{settings.tagline || "Fresh flowers, every day"}</p>
            <h1 id="hero-h" className="mt-2 font-display text-[28px] leading-[1.12] text-leaf sm:text-4xl lg:text-[44px]">
              Pooja flowers, garlands &amp; bouquets, fresh every morning
            </h1>
            <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-ink/75 sm:text-base">
              From the daily archanai to the wedding mandap, we pick flowers at dawn and string them to order. Fill your cart and we confirm price and delivery on WhatsApp.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/shop" className="btn-primary">Shop all flowers</Link>
              <a href={whatsappLink(settings.whatsapp, "Hello! I'd like to know about your flowers.")} target="_blank" rel="noopener" className="btn-ghost">
                <WhatsAppIcon className="h-5 w-5" /> Ask on WhatsApp
              </a>
            </div>
          </div>
          <ul className="grid grid-cols-2 gap-3">
            {[
              [Sunrise, "Picked at dawn", "Straight from the morning flower market"],
              [Truck, "Same-day delivery", "Order by 10 am for delivery today"],
              [HandHeart, "Strung to order", "Every garland is made for you"],
              [BadgeCheck, `${products.length}+ products`, `${categories.length} categories for every occasion`],
            ].map(([Icon, t, d]) => {
              const I = Icon as typeof Sunrise;
              return (
                <li key={t as string} className="rounded-[var(--radius-card)] border border-line bg-white/70 p-3.5 sm:p-4">
                  <I className="h-5 w-5 text-maroon" strokeWidth={1.9} />
                  <p className="mt-2 text-[14px] font-bold text-ink">{t as string}</p>
                  <p className="mt-0.5 text-[12.5px] leading-snug text-muted">{d as string}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Categories */}
      <section className="container-page mt-12" aria-labelledby="cat-h">
        <div className="mb-4 flex items-end justify-between">
          <h2 id="cat-h" className="font-display text-2xl text-leaf sm:text-3xl">Shop by category</h2>
          <Link href="/shop" className="text-sm font-semibold text-leaf underline-offset-4 hover:underline">See all</Link>
        </div>
        <CategoryRail categories={categories} products={products} />
      </section>

      {/* Popular */}
      {popular.length > 0 && (
        <section className="container-page mt-12" aria-labelledby="pop-h">
          <div className="mb-4 flex items-end justify-between">
            <h2 id="pop-h" className="font-display text-2xl text-leaf sm:text-3xl">Bestsellers this week</h2>
            <Link href="/shop" className="text-sm font-semibold text-leaf underline-offset-4 hover:underline">View all</Link>
          </div>
          <div className="grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
            {popular.map((p, i) => (
              <ProductCard key={p.id} product={p} priority={i < 2} />
            ))}
          </div>
        </section>
      )}

      {/* How ordering works — a real sequence, so it is numbered */}
      <section id="how-to-order" className="mt-16 scroll-mt-20 bg-leaf text-jasmine">
        <div className="container-page py-12 sm:py-16">
          <h2 className="font-display text-2xl sm:text-3xl">Ordering takes a minute</h2>
          <p className="mt-2 max-w-lg text-jasmine/75">No sign-up and no online payment. You talk to us directly before anything is confirmed.</p>
          <ol className="mt-8 grid gap-6 sm:grid-cols-3">
            {[
              ["Pick your flowers", "Choose the size and quantity. Your cart stays saved on this phone."],
              ["Send your enquiry", "Add your date and area. We receive your full cart as a WhatsApp message."],
              ["We confirm on WhatsApp", "We check today's flowers, confirm the final price and arrange delivery or pickup."],
            ].map(([t, d], i) => (
              <li key={t} className="flex gap-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-marigold font-display text-lg text-ink">{i + 1}</span>
                <div>
                  <h3 className="text-lg font-bold">{t}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-jasmine/75">{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* More products */}
      {latest.length > 0 && (
        <section className="container-page mt-14" aria-labelledby="more-h">
          <div className="mb-4 flex items-end justify-between">
            <h2 id="more-h" className="font-display text-2xl text-leaf sm:text-3xl">More to choose from</h2>
            <Link href="/shop" className="text-sm font-semibold text-leaf underline-offset-4 hover:underline">View all</Link>
          </div>
          <div className="grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
            {latest.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="container-page mt-16 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]" aria-labelledby="faq-h">
        <div>
          <h2 id="faq-h" className="font-display text-2xl text-leaf sm:text-3xl">Questions before you order</h2>
          <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-muted">
            Anything else, message us on WhatsApp{settings.hours ? ` (${settings.hours.charAt(0).toLowerCase()}${settings.hours.slice(1)})` : ""}.
          </p>
        </div>
        <Faq items={faqs} />
      </section>
    </>
  );
}
