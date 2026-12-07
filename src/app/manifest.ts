import type { MetadataRoute } from "next";
import { getSettings } from "@/lib/data";

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const s = await getSettings();
  return {
    name: s.storeName,
    short_name: s.storeName.split(" ")[0],
    description: `Pooja flowers, garlands, bouquets and event decoration from ${s.storeName}. Order on WhatsApp.`,
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#fffdf8",
    theme_color: "#fffdf8",
    categories: ["shopping", "lifestyle"],
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
      { src: "/icon-512", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "Shop flowers", url: "/shop" },
      { name: "My cart", url: "/cart" },
    ],
  };
}
