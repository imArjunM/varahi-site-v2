import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { getSettings } from "@/lib/data";
import { siteUrl } from "@/lib/format";
import "./globals.css";

const yeseva = localFont({
  src: "../fonts/yeseva-one-latin-400-normal.woff2",
  variable: "--font-yeseva",
  display: "swap",
  weight: "400",
});

const manrope = localFont({
  src: "../fonts/manrope-latin-wght-normal.woff2",
  variable: "--font-manrope",
  display: "swap",
  weight: "200 800",
});

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings();
  const where = s.city ? ` in ${s.city}` : "";
  const title = `${s.storeName} | Pooja flowers, garlands & bouquets${where}`;
  const description = `Divine flowers for every special moment: pooja flowers, garlands, wedding malai, bouquets and event decoration${where}. Browse prices, add to cart and confirm your order on WhatsApp with ${s.storeName}.`;
  return {
    metadataBase: new URL(siteUrl()),
    title: { default: title, template: `%s | ${s.storeName}` },
    description,
    applicationName: s.storeName,
    keywords: ["pooja flowers", "flower garland", "wedding garland", "flower bouquet", "event flower decoration", "kalyana malai", "jasmine flowers", "malli poo", "pooja garland", "thoranam", "florist", s.city].filter(Boolean),
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      siteName: s.storeName,
      title,
      description,
      url: "/",
      locale: "en_IN",
    },
    twitter: { card: "summary_large_image", title, description },
    appleWebApp: { capable: true, title: s.storeName, statusBarStyle: "default" },
    formatDetection: { telephone: false },
    robots: { index: true, follow: true },
  };
}

export const viewport: Viewport = {
  themeColor: "#fffdf8",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${yeseva.variable} ${manrope.variable}`}>
      <body>{children}</body>
    </html>
  );
}
