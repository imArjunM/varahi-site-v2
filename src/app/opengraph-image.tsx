import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { getSettings } from "@/lib/data";

export const runtime = "nodejs";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Varahi Flowers: divine flowers for every special moment";

const dots = Array.from({ length: 24 }, (_, i) => i);

export default async function OgImage() {
  const s = await getSettings();
  const font = await readFile(path.join(process.cwd(), "src/fonts/yeseva-one-latin-400-normal.woff"));
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#fffdf8", position: "relative" }}>
        {/* thoranam strip */}
        <div style={{ display: "flex", height: 8, background: "#c9a35a", width: "100%" }} />
        <div style={{ display: "flex", justifyContent: "space-around", width: "100%", marginTop: -2 }}>
          {dots.map((i) => (
            <div
              key={i}
              style={{
                width: i % 2 ? 26 : 18,
                height: i % 2 ? 26 : 44,
                borderRadius: i % 2 ? 13 : "0 0 18px 18px",
                background: i % 4 === 1 ? "#f2a20c" : i % 4 === 3 ? "#b0173e" : "#2f6b3f",
              }}
            />
          ))}
        </div>
        <div style={{ display: "flex", flexDirection: "column", padding: "70px 80px 0", flex: 1 }}>
          <div style={{ display: "flex", fontFamily: "Yeseva", fontSize: 104, lineHeight: 1.05 }}>
            <span style={{ color: "#8a1020" }}>{s.storeName.split(" ")[0]}</span>
            <span style={{ color: "#17402b", marginLeft: 24 }}>{s.storeName.split(" ").slice(1).join(" ")}</span>
          </div>
          <div style={{ fontSize: 26, letterSpacing: 6, color: "#a8842f", marginTop: 18, textTransform: "uppercase" }}>{s.tagline}</div>
          <div style={{ fontSize: 40, color: "#1c2a22", marginTop: 24, maxWidth: 900 }}>
            {`Pooja flowers, garlands, weddings, bouquets and events${s.city ? ` in ${s.city}` : ""}.`}
          </div>
          <div style={{ display: "flex", marginTop: "auto", marginBottom: 60, alignItems: "center", gap: 16 }}>
            <div style={{ background: "#17402b", color: "#fffdf8", fontSize: 30, padding: "16px 32px", borderRadius: 999 }}>Order on WhatsApp</div>
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Yeseva", data: font, weight: 400, style: "normal" }] },
  );
}
