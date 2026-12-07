/** Shared marigold mark for generated PNG icons (next/og). */
export function MarigoldMark({ size }: { size: number }) {
  const r = size * 0.32;
  return (
    <div style={{ width: size, height: size, background: "#17402b", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width={r * 2.2} height={r * 2.2} viewBox="-22 -22 44 44">
        <circle r="20" fill="#f2a20c" />
        <circle r="20" fill="none" stroke="#d9800a" strokeWidth="5.6" strokeDasharray="6.4 4.4" />
        <circle r="12.4" fill="#f7b733" />
        <circle r="12.4" fill="none" stroke="#e08a0b" strokeWidth="3.6" strokeDasharray="4.4 3.6" />
        <circle r="4.4" fill="#c96f08" />
      </svg>
    </div>
  );
}
