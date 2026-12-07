import { Header } from "@/components/store/Header";
import { Footer } from "@/components/store/Footer";
import { TabBar } from "@/components/store/TabBar";
import { AddedToast } from "@/components/store/AddedToast";
import { JsonLd } from "@/components/JsonLd";
import { getCategories, getSettings } from "@/lib/data";
import { siteUrl } from "@/lib/format";
import { whatsappLink } from "@/lib/whatsapp";

export default async function StoreLayout({ children }: { children: React.ReactNode }) {
  const [settings, categories] = await Promise.all([getSettings(), getCategories()]);
  const url = siteUrl();

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Florist",
          "@id": `${url}/#store`,
          name: settings.storeName,
          url,
          image: `${url}/opengraph-image`,
          telephone: settings.phone || undefined,
          email: settings.email || undefined,
          address: settings.address
            ? { "@type": "PostalAddress", streetAddress: settings.address, addressLocality: settings.city || undefined, addressCountry: "IN" }
            : undefined,
          priceRange: "₹₹",
          currenciesAccepted: "INR",
          sameAs: [whatsappLink(settings.whatsapp)],
        }}
      />
      <Header settings={settings} />
      <main className="min-h-[60vh]">{children}</main>
      <div className="pb-tabbar">
        <Footer settings={settings} categories={categories} />
      </div>
      <AddedToast />
      <TabBar whatsappHref={whatsappLink(settings.whatsapp)} />
    </>
  );
}
