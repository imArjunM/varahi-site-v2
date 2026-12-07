import { Bloom, Leaf, type BloomKind } from "./Bloom";

/** A wedding malai drawn as a generative SVG: blooms are placed at equal
 *  spacing along a hanging curve, in three strands, with a tassel at the base. */
export function GarlandArt({ className = "" }: { className?: string }) {
  const W = 420;
  const H = 460;
  const left = 70;
  const right = W - 70;
  const top = 26;
  const depth = 360;

  // Sample the curve (a deep parabola, like a garland worn round the neck)
  const samples: { x: number; y: number }[] = [];
  for (let i = 0; i <= 400; i++) {
    const t = i / 400;
    const x = left + (right - left) * t;
    const u = (t - 0.5) * 2;
    const y = top + depth * (1 - u * u) * (0.9 + 0.1 * (1 - Math.abs(u)));
    samples.push({ x, y });
  }
  // Re-sample by arc length
  const pts: { x: number; y: number; nx: number; ny: number }[] = [];
  const step = 15;
  let acc = 0;
  for (let i = 1; i < samples.length; i++) {
    const a = samples[i - 1];
    const b = samples[i];
    const d = Math.hypot(b.x - a.x, b.y - a.y);
    acc += d;
    if (acc >= step) {
      acc = 0;
      const tx = (b.x - a.x) / d;
      const ty = (b.y - a.y) / d;
      pts.push({ x: b.x, y: b.y, nx: -ty, ny: tx });
    }
  }

  const outer: BloomKind[] = ["rose", "rose", "jasmine"];
  const blooms: { kind: BloomKind; x: number; y: number; r: number; rot: number }[] = [];
  pts.forEach((p, i) => {
    blooms.push({ kind: "tuberose", x: p.x + p.nx * 14, y: p.y + p.ny * 14, r: 7, rot: (i * 37) % 360 });
    blooms.push({ kind: "tuberose", x: p.x - p.nx * 14, y: p.y - p.ny * 14, r: 7, rot: (i * 53) % 360 });
    blooms.push({ kind: outer[i % 3], x: p.x, y: p.y, r: i % 3 === 2 ? 8 : 10, rot: (i * 71) % 360 });
  });

  const bottom = { x: W / 2, y: top + depth * 0.9 + depth * 0.1 };

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={className} role="img" aria-label="Illustration of a rose, jasmine and tuberose wedding garland">
      {/* tassel */}
      <g transform={`translate(${bottom.x} ${bottom.y + 14})`}>
        <Leaf x={-12} y={0} len={44} rotate={18} />
        <Leaf x={12} y={0} len={44} rotate={-18} />
        <Bloom kind="marigold" y={10} r={14} />
        <Bloom kind="rose" y={40} r={10} />
        <Bloom kind="jasmine" y={60} r={7} />
        <line x1={0} y1={66} x2={0} y2={86} stroke="#c9a35a" strokeWidth={2} />
        <Bloom kind="marigold" y={90} r={7} />
      </g>
      {blooms.map((b, i) => (
        <Bloom key={i} kind={b.kind} x={b.x} y={b.y} r={b.r} rotate={b.rot} />
      ))}
    </svg>
  );
}
