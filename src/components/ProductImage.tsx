import Image from "next/image";
import type { ReactNode } from "react";
import { Bloom, Leaf, type BloomKind } from "./brand/Bloom";

const BGS = ["#fbe6eb", "#fdf0d2", "#eef3ea", "#f5e8cf", "#fbeee6"];

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

/** Which flowers to draw, read from the product's own name. */
function flowersFor(name: string, h: number): BloomKind[] {
  const n = name.toLowerCase();
  const out: BloomKind[] = [];
  const add = (k: BloomKind, re: RegExp) => re.test(n) && !out.includes(k) && out.push(k);
  add("lotus", /lotus|thamarai|varalakshmi|lakshmi/);
  add("orchid", /orchid/);
  add("hibiscus", /hibiscus|sembaruthi|ganesh|vinayagar|amman/);
  add("gerbera", /gerbera|sunshine/);
  add("lily", /lily|lilies/);
  add("rose", /rose|petal|kumkum|love|heart|car\b/);
  add("pinkrose", /pink|carnation|pastel|arali|engagement|reception/);
  add("tuberose", /tuberose|sampangi/);
  add("marigold", /marigold|saamanthi|kanakambaram|thoranam|sevanthi|chrysanthemum|rangoli|diwali|deepam|pongal|navaratri|golu|mandap|entrance|festival/);
  add("jasmine", /jasmine|malli|mullai|jadai|veni|gajra|tulsi|bharatanatyam|white|wedding|bridal/);
  const fallback: BloomKind[] = ["rose", "marigold", "jasmine"];
  if (out.length === 0) out.push(fallback[(h >>> 3) % 3]);
  if (out.length === 1) out.push(out[0] === "jasmine" ? "tuberose" : "jasmine");
  return out;
}

type Style = "bouquet" | "box" | "basket" | "ring" | "heart" | "thoranam" | "arch" | "garland" | "string" | "plate" | "single";

/** Which arrangement to draw, also read from the name (works for category names too). */
function styleFor(name: string): Style {
  const n = name.toLowerCase();
  if (/bouquet|bunch/.test(n)) return "bouquet";
  if (/\bbox\b/.test(n)) return "box";
  if (/basket|hamper/.test(n)) return "basket";
  if (/veni|gajra/.test(n)) return "ring";
  if (/\bcar\b/.test(n)) return "heart";
  if (/thoranam|door|festival/.test(n)) return "thoranam";
  if (/mandap|stage|entrance|arch|backdrop|event|decor|gruhapravesam|housewarming/.test(n)) return "arch";
  if (/garland|malai|\bmala\b|wedding/.test(n)) return "garland";
  if (/string|mozham|jadai|jasmine|hair|bharatanatyam/.test(n)) return "string";
  if (/petal|loose|archanai|kit|pack|set|tray|thattu|subscription|rangoli|buds|pooja|flowers/.test(n)) return "plate";
  return "single";
}

/* ───────────── arrangements (all drawn in a -60..60 box) ───────────── */

function curvePoints(fn: (t: number) => [number, number], step: number) {
  const samples: [number, number][] = [];
  for (let i = 0; i <= 300; i++) samples.push(fn(i / 300));
  const pts: [number, number][] = [samples[0]];
  let acc = 0;
  for (let i = 1; i < samples.length; i++) {
    acc += Math.hypot(samples[i][0] - samples[i - 1][0], samples[i][1] - samples[i - 1][1]);
    if (acc >= step) {
      acc = 0;
      pts.push(samples[i]);
    }
  }
  return pts;
}

function Garland({ k, h }: { k: BloomKind[]; h: number }) {
  const pts = curvePoints((t) => {
    const u = (t - 0.5) * 2;
    return [u * 36, -50 + 82 * (1 - u * u)];
  }, 8.5);
  return (
    <>
      <g transform="translate(0 36)">
        <Leaf x={-5} y={-2} len={18} rotate={20} />
        <Leaf x={5} y={-2} len={18} rotate={-20} />
        <Bloom kind="marigold" y={4} r={6} />
        <Bloom kind={k[0]} y={15} r={5} />
      </g>
      {pts.map(([x, y], i) => (
        <Bloom key={i} kind={i % 3 === 2 ? k[1] : k[0]} x={x} y={y} r={i % 3 === 2 ? 5 : 6.2} rotate={(i * 47 + h) % 360} />
      ))}
      {pts.map(([x, y], i) =>
        i % 2 ? <Bloom key={`j${i}`} kind={k.includes("jasmine") ? "jasmine" : "tuberose"} x={x * 0.78} y={y - 6} r={3.4} rotate={(i * 31) % 360} /> : null,
      )}
    </>
  );
}

function Bouquet({ k, h }: { k: BloomKind[]; h: number }) {
  const wraps = [
    ["#e9c9a0", "#d4ad7d"],
    ["#f6d3dd", "#e9aebf"],
    ["#f4efe4", "#ddd3bf"],
    ["#d8e6dc", "#b5cdbd"],
  ];
  const [wrap, fold] = wraps[(h >>> 5) % wraps.length];
  const spots: [number, number, number][] = [
    [0, -36, 11], [-19, -28, 11], [19, -28, 11], [-30, -12, 9], [30, -12, 9],
    [-10, -14, 12], [12, -14, 12], [0, -2, 10], [-21, 2, 8], [21, 2, 8],
  ];
  return (
    <>
      <Leaf x={-14} y={-18} len={36} rotate={-160} />
      <Leaf x={14} y={-18} len={36} rotate={160} />
      <Leaf x={0} y={-30} len={32} rotate={180} fill="#3d7a4c" />
      <path d="M-40 -6 L40 -6 L8 54 L-8 54 Z" fill={fold} />
      {spots.map(([x, y, r], i) => (
        <Bloom key={i} kind={k[i % k.length]} x={x} y={y} r={r} rotate={(i * 53 + h) % 360} />
      ))}
      <path d="M-36 6 L0 0 L36 6 L8 56 L-8 56 Z" fill={wrap} />
      <path d="M0 0 L-8 56 M0 0 L8 56" stroke={fold} strokeWidth={1.2} />
      <g transform="translate(0 30)">
        <ellipse cx={-8} cy={0} rx={8} ry={4.5} fill="#b0173e" transform="rotate(-20 -8 0)" />
        <ellipse cx={8} cy={0} rx={8} ry={4.5} fill="#b0173e" transform="rotate(20 8 0)" />
        <path d="M-2 2 L-8 16 M2 2 L8 16" stroke="#b0173e" strokeWidth={2.2} strokeLinecap="round" />
        <circle r={3.4} fill="#8f1131" />
      </g>
    </>
  );
}

function FlowerBox({ k, h }: { k: BloomKind[]; h: number }) {
  const spots: [number, number][] = [];
  for (let row = 0; row < 3; row++)
    for (let c = -2; c <= 2; c++) {
      const x = c * 13 + (row % 2 ? 6.5 : 0);
      if (Math.abs(x) > 32) continue;
      spots.push([x, -14 + row * 8]);
    }
  return (
    <>
      <rect x={-38} y={-6} width={76} height={50} rx={4} fill="#1c2a22" />
      <ellipse cx={0} cy={44} rx={38} ry={9} fill="#14201a" />
      <ellipse cx={0} cy={-6} rx={38} ry={14} fill="#0f1813" />
      <rect x={-38} y={14} width={76} height={6} fill="#c9a35a" />
      {spots.map(([x, y], i) => (
        <Bloom key={i} kind={k[i % k.length]} x={x} y={y} r={8} rotate={(i * 41 + h) % 360} />
      ))}
    </>
  );
}

function Basket({ k, h }: { k: BloomKind[]; h: number }) {
  const heap: [number, number, number][] = [
    [-24, -4, 10], [-6, -10, 11], [14, -8, 11], [30, -2, 9], [-14, -24, 10], [6, -26, 10], [22, -20, 8], [-30, -16, 7],
  ];
  return (
    <>
      <path d="M-40 -2 C -40 -60, 40 -60, 40 -2" fill="none" stroke="#9a6b3a" strokeWidth={5} />
      {heap.map(([x, y, r], i) => (
        <Bloom key={i} kind={k[i % k.length]} x={x} y={y} r={r} rotate={(i * 61 + h) % 360} />
      ))}
      <path d="M-46 0 L46 0 L36 42 L-36 42 Z" fill="#c08a4f" />
      {[8, 18, 28].map((y) => (
        <line key={y} x1={-46 + y * 0.24} y1={y} x2={46 - y * 0.24} y2={y} stroke="#9a6b3a" strokeWidth={1.4} />
      ))}
      {[-30, -15, 0, 15, 30].map((x) => (
        <line key={x} x1={x} y1={0} x2={x * 0.8} y2={42} stroke="#9a6b3a" strokeWidth={1.2} />
      ))}
      <rect x={-48} y={-4} width={96} height={7} rx={3.5} fill="#a8743f" />
    </>
  );
}

function Ring({ k, h }: { k: BloomKind[]; h: number }) {
  const n = 18;
  return (
    <>
      {Array.from({ length: n }, (_, i) => {
        const a = (i / n) * Math.PI * 2;
        return <Bloom key={i} kind="jasmine" x={Math.cos(a) * 32} y={Math.sin(a) * 32} r={7.5} rotate={(i * 29 + h) % 360} />;
      })}
      {Array.from({ length: 10 }, (_, i) => {
        const a = (i / 10) * Math.PI * 2 + 0.3;
        return <Bloom key={`i${i}`} kind="jasmine" x={Math.cos(a) * 20} y={Math.sin(a) * 20} r={5.5} rotate={(i * 37) % 360} />;
      })}
      <Bloom kind={k.find((x) => x !== "jasmine") ?? "rose"} r={12} rotate={h % 90} />
    </>
  );
}

function Heart({ k, h }: { k: BloomKind[]; h: number }) {
  const pts = curvePoints((t) => {
    const a = t * Math.PI * 2;
    const x = 16 * Math.sin(a) ** 3;
    const y = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a));
    return [x * 2.6, y * 2.6 - 4];
  }, 9);
  return (
    <>
      {pts.map(([x, y], i) => (
        <Bloom key={i} kind={i % 4 === 3 ? "jasmine" : k.includes("rose") ? "rose" : k[0]} x={x} y={y} r={6} rotate={(i * 41 + h) % 360} />
      ))}
      <Bloom kind="pinkrose" x={0} y={-6} r={9} />
      <Bloom kind="jasmine" x={-12} y={4} r={6} />
      <Bloom kind="jasmine" x={12} y={4} r={6} />
    </>
  );
}

function Strand({ x, len, k, h }: { x: number; len: number; k: BloomKind[]; h: number }) {
  const n = Math.floor(len / 8);
  return (
    <>
      {Array.from({ length: n }, (_, i) => (
        <Bloom key={i} kind={i === n - 1 ? "rose" : i % 3 === 2 ? k[1] : "marigold"} x={x} y={-44 + 6 + i * 8} r={i === n - 1 ? 5 : 4.4} rotate={(i * 53 + h) % 360} />
      ))}
    </>
  );
}

function Thoranam({ k, h }: { k: BloomKind[]; h: number }) {
  const lens = [64, 44, 76, 50, 86, 50, 76, 44, 64];
  return (
    <>
      {lens.map((l, i) => (
        <Strand key={i} x={-48 + i * 12} len={l} k={k} h={h + i} />
      ))}
      {Array.from({ length: 11 }, (_, i) => (
        <Leaf key={i} x={-54 + i * 10.8} y={-50} len={20} rotate={i % 2 ? 8 : -8} fill={i % 2 ? "#2f6b3f" : "#3d7a4c"} />
      ))}
      <rect x={-58} y={-54} width={116} height={5} rx={2.5} fill="#c9a35a" />
    </>
  );
}

function Arch({ k, h }: { k: BloomKind[]; h: number }) {
  const pts = curvePoints((t) => {
    const a = Math.PI + t * Math.PI;
    return [Math.cos(a) * 40, Math.sin(a) * 40 + 4];
  }, 8);
  return (
    <>
      <rect x={-44} y={4} width={7} height={52} fill="#c9a35a" />
      <rect x={37} y={4} width={7} height={52} fill="#c9a35a" />
      {[-24, -8, 8, 24].map((x, i) => (
        <g key={x}>
          {Array.from({ length: 4 + (i % 2) * 2 }, (_, j) => (
            <Bloom key={j} kind={j % 2 ? "jasmine" : "marigold"} x={x} y={-20 + j * 7 + (Math.abs(x) > 10 ? 10 : 0)} r={3.6} rotate={(j * 40 + h) % 360} />
          ))}
        </g>
      ))}
      {pts.map(([x, y], i) => (
        <Bloom key={i} kind={k[i % k.length]} x={x} y={y} r={6.4} rotate={(i * 59 + h) % 360} />
      ))}
      <Bloom kind="rose" x={-40} y={6} r={9} />
      <Bloom kind="rose" x={40} y={6} r={9} />
      <Leaf x={-40} y={8} len={16} rotate={-30} />
      <Leaf x={40} y={8} len={16} rotate={30} />
    </>
  );
}

function StringArt({ k, h }: { k: BloomKind[]; h: number }) {
  const strand = (off: number) =>
    curvePoints((t) => [-48 + t * 96, Math.sin(t * Math.PI * 2 + off) * 16 + (t - 0.5) * 36], 4.6);
  const accent = k.find((x) => x !== "jasmine") ?? "marigold";
  return (
    <>
      {[0, 1.2].map((off, s) =>
        strand(off).map(([x, y], i) => (
          <Bloom
            key={`${s}-${i}`}
            kind={i % 4 === 3 && accent !== "lotus" ? accent : "jasmine"}
            x={x}
            y={y + s * 12 - 6}
            r={i % 4 === 3 ? 5 : 5.6}
            rotate={(i * 67 + h + s * 30) % 360}
          />
        )),
      )}
    </>
  );
}

function Plate({ k, h }: { k: BloomKind[]; h: number }) {
  const spots: [number, number, number][] = [
    [0, 0, 12], [-20, -12, 10], [20, -12, 10], [-22, 12, 9], [22, 12, 10], [0, -26, 9], [0, 24, 9], [-34, 0, 7], [34, 0, 7],
  ];
  return (
    <>
      <circle r={52} fill="#c08a2c" />
      <circle r={48} fill="#e3b04b" />
      <circle r={40} fill="#efc463" />
      <circle r={48} fill="none" stroke="#c99434" strokeWidth={1.2} strokeDasharray="3 3" />
      {Array.from({ length: 14 }, (_, i) => {
        const a = i * 2.4 + h;
        const rr = 14 + ((h >>> i) % 22);
        return <ellipse key={`p${i}`} cx={Math.cos(a) * rr} cy={Math.sin(a) * rr} rx={2.6} ry={4} fill={i % 2 ? "#b0173e" : "#f2a20c"} transform={`rotate(${(i * 47) % 180} ${Math.cos(a) * rr} ${Math.sin(a) * rr})`} />;
      })}
      {spots.map(([x, y, r], i) => (
        <Bloom key={i} kind={k[i % k.length]} x={x} y={y} r={r} rotate={(i * 71 + h) % 360} />
      ))}
    </>
  );
}

function Single({ k, h }: { k: BloomKind[]; h: number }) {
  return (
    <>
      <Leaf x={-6} y={6} len={44} rotate={140} fill="#3d7a4c" />
      <Leaf x={6} y={6} len={40} rotate={-140} fill="#2f6b3f" />
      {k[0] === "jasmine" ? (
        <>
          <Bloom kind="jasmine" x={-12} y={-4} r={18} rotate={h % 72} />
          <Bloom kind="jasmine" x={14} y={-10} r={15} rotate={(h * 3) % 72} />
          <Bloom kind="jasmine" x={4} y={14} r={16} rotate={(h * 7) % 72} />
        </>
      ) : (
        <Bloom kind={k[0]} r={30} rotate={k[0] === "lotus" ? 0 : h % 90} />
      )}
      <Bloom kind={k[1]} x={30} y={24} r={11} />
      <Bloom kind={k[1] === "jasmine" ? "marigold" : "jasmine"} x={-30} y={26} r={9} />
    </>
  );
}

const ART: Record<Style, (p: { k: BloomKind[]; h: number }) => ReactNode> = {
  bouquet: Bouquet,
  box: FlowerBox,
  basket: Basket,
  ring: Ring,
  heart: Heart,
  thoranam: Thoranam,
  arch: Arch,
  garland: Garland,
  string: StringArt,
  plate: Plate,
  single: Single,
};

/** Drawn product art, chosen from the name. Used until a real photo is uploaded. */
export function FlowerArt({ name, className = "" }: { name: string; className?: string }) {
  const h = hash(name);
  const kinds = flowersFor(name, h);
  const Art = ART[styleFor(name)];
  const bg = kinds.includes("orchid") ? "#f1e8f6" : BGS[(h >>> 7) % BGS.length];
  return (
    <div className={`absolute inset-0 flex items-center justify-center ${className}`} style={{ background: `radial-gradient(circle at 50% 42%, #fffdf8 0%, ${bg} 62%)` }} role="img" aria-label={name}>
      <svg viewBox="-60 -60 120 120" className="h-[78%] w-[78%] drop-shadow-[0_6px_10px_rgba(60,30,10,0.12)]">
        <Art k={kinds} h={h} />
      </svg>
    </div>
  );
}

/** Product / category photo with drawn art when no photo is set yet. */
export function ProductImage({
  src,
  alt,
  sizes,
  priority = false,
  className = "",
}: {
  src?: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  if (src) {
    return <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={`object-cover ${className}`} />;
  }
  return <FlowerArt name={alt} className={className} />;
}
