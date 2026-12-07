/** Small SVG flower primitives used in the illustrations and image placeholders.
 *  All drawn around (0,0) so they can be placed with a transform. */

export type BloomKind = "rose" | "pinkrose" | "jasmine" | "marigold" | "tuberose" | "lotus" | "orchid" | "hibiscus" | "gerbera" | "lily";

export function Bloom({ kind, r = 10, x = 0, y = 0, rotate = 0 }: { kind: BloomKind; r?: number; x?: number; y?: number; rotate?: number }) {
  const t = `translate(${x} ${y}) rotate(${rotate})`;
  if (kind === "jasmine") {
    const petals = [0, 72, 144, 216, 288];
    return (
      <g transform={t}>
        {petals.map((a) => (
          <ellipse key={a} cx={0} cy={-r * 0.55} rx={r * 0.32} ry={r * 0.55} fill="#fffef9" stroke="#e8dfc9" strokeWidth={0.6} transform={`rotate(${a})`} />
        ))}
        <circle r={r * 0.16} fill="#f3dc8a" />
      </g>
    );
  }
  if (kind === "tuberose") {
    return (
      <g transform={t}>
        <ellipse rx={r * 0.5} ry={r * 0.95} fill="#fff6df" stroke="#d8c79c" strokeWidth={0.8} />
        <ellipse rx={r * 0.2} ry={r * 0.55} fill="#f0dfb2" />
      </g>
    );
  }
  if (kind === "marigold") {
    return (
      <g transform={t}>
        <circle r={r} fill="#f2a20c" />
        <circle r={r} fill="none" stroke="#d9800a" strokeWidth={r * 0.28} strokeDasharray={`${r * 0.32} ${r * 0.22}`} />
        <circle r={r * 0.62} fill="#f7b733" />
        <circle r={r * 0.62} fill="none" stroke="#e08a0b" strokeWidth={r * 0.18} strokeDasharray={`${r * 0.22} ${r * 0.18}`} />
        <circle r={r * 0.22} fill="#c96f08" />
      </g>
    );
  }
  if (kind === "lotus") {
    const back = [-60, -30, 0, 30, 60];
    return (
      <g transform={t}>
        {back.map((a) => (
          <ellipse key={a} cx={0} cy={-r * 0.55} rx={r * 0.3} ry={r * 0.62} fill="#f6a5c0" stroke="#e0789d" strokeWidth={0.7} transform={`rotate(${a}) translate(0 ${r * 0.15})`} />
        ))}
        {[-22, 22].map((a) => (
          <ellipse key={a} cx={0} cy={-r * 0.45} rx={r * 0.26} ry={r * 0.52} fill="#fbd0df" stroke="#e98aac" strokeWidth={0.6} transform={`rotate(${a}) translate(0 ${r * 0.2})`} />
        ))}
        <ellipse cx={0} cy={r * 0.12} rx={r * 0.55} ry={r * 0.16} fill="#f3c24b" />
      </g>
    );
  }
  if (kind === "orchid") {
    return (
      <g transform={t}>
        {[0, 72, 144, 216, 288].map((a, i) => (
          <ellipse key={a} cx={0} cy={-r * 0.5} rx={r * (i === 0 ? 0.42 : 0.34)} ry={r * 0.55} fill={i === 0 ? "#7a2f8f" : "#b05cc4"} stroke="#6b2580" strokeWidth={0.5} transform={`rotate(${a})`} />
        ))}
        <circle r={r * 0.2} fill="#f6e27a" />
      </g>
    );
  }
  if (kind === "hibiscus") {
    return (
      <g transform={t}>
        {[0, 72, 144, 216, 288].map((a) => (
          <path key={a} d={`M0 0 C ${r * 0.55} ${-r * 0.3}, ${r * 0.5} ${-r}, 0 ${-r} C ${-r * 0.5} ${-r}, ${-r * 0.55} ${-r * 0.3}, 0 0 Z`} fill="#d6203a" stroke="#a3142a" strokeWidth={0.6} transform={`rotate(${a})`} />
        ))}
        <circle r={r * 0.22} fill="#8a0f22" />
        <line x1={0} y1={0} x2={r * 0.55} y2={-r * 0.75} stroke="#f2c14e" strokeWidth={r * 0.07} strokeLinecap="round" />
      </g>
    );
  }
  if (kind === "gerbera") {
    const n = 16;
    return (
      <g transform={t}>
        {Array.from({ length: n }, (_, i) => (
          <ellipse key={i} cx={0} cy={-r * 0.62} rx={r * 0.13} ry={r * 0.4} fill={i % 2 ? "#f7b52a" : "#f39b1c"} transform={`rotate(${(360 / n) * i})`} />
        ))}
        <circle r={r * 0.32} fill="#5b3a12" />
        <circle r={r * 0.18} fill="#8a5a1c" />
      </g>
    );
  }
  if (kind === "lily") {
    return (
      <g transform={t}>
        {[0, 60, 120, 180, 240, 300].map((a) => (
          <path key={a} d={`M0 0 C ${r * 0.3} ${-r * 0.35}, ${r * 0.18} ${-r * 0.85}, 0 ${-r} C ${-r * 0.18} ${-r * 0.85}, ${-r * 0.3} ${-r * 0.35}, 0 0 Z`} fill="#fffdf6" stroke="#ddd3bb" strokeWidth={0.6} transform={`rotate(${a})`} />
        ))}
        {[20, 140, 260].map((a) => (
          <circle key={a} cx={0} cy={-r * 0.4} r={r * 0.07} fill="#b5651d" transform={`rotate(${a})`} />
        ))}
        <circle r={r * 0.12} fill="#c7d98a" />
      </g>
    );
  }
  if (kind === "pinkrose") {
    return (
      <g transform={t}>
        <circle r={r} fill="#ec7fa3" />
        <path d={`M ${-r * 0.55} ${r * 0.1} a ${r * 0.55} ${r * 0.55} 0 1 1 ${r * 1.1} 0`} fill="none" stroke="#c94f7a" strokeWidth={r * 0.14} strokeLinecap="round" />
        <path d={`M ${-r * 0.28} ${-r * 0.05} a ${r * 0.3} ${r * 0.3} 0 1 0 ${r * 0.56} 0`} fill="none" stroke="#c94f7a" strokeWidth={r * 0.12} strokeLinecap="round" />
        <circle r={r} fill="none" stroke="#d35f87" strokeWidth={r * 0.1} />
      </g>
    );
  }
  // rose
  return (
    <g transform={t}>
      <circle r={r} fill="#b0173e" />
      <path d={`M ${-r * 0.55} ${r * 0.1} a ${r * 0.55} ${r * 0.55} 0 1 1 ${r * 1.1} 0`} fill="none" stroke="#7e0d2b" strokeWidth={r * 0.14} strokeLinecap="round" />
      <path d={`M ${-r * 0.28} ${-r * 0.05} a ${r * 0.3} ${r * 0.3} 0 1 0 ${r * 0.56} 0`} fill="none" stroke="#7e0d2b" strokeWidth={r * 0.12} strokeLinecap="round" />
      <circle r={r} fill="none" stroke="#8f1131" strokeWidth={r * 0.1} />
    </g>
  );
}

export function Leaf({ x = 0, y = 0, len = 34, rotate = 0, fill = "#2f6b3f" }: { x?: number; y?: number; len?: number; rotate?: number; fill?: string }) {
  const w = len * 0.36;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <path d={`M0 0 C ${w} ${len * 0.25}, ${w * 0.8} ${len * 0.75}, 0 ${len} C ${-w * 0.8} ${len * 0.75}, ${-w} ${len * 0.25}, 0 0 Z`} fill={fill} />
      <path d={`M0 ${len * 0.08} L0 ${len * 0.92}`} stroke="#8fbf8f" strokeOpacity={0.55} strokeWidth={1} />
    </g>
  );
}
