import { Bloom, Leaf } from "./Bloom";

/** A doorway thoranam: a cord of mango leaves, marigolds and jasmine that
 *  hangs across the top of the page. Tiled with an SVG pattern so it fills
 *  any width without stretching. */
export function Thoranam({ className = "", animate = true }: { className?: string; animate?: boolean }) {
  return (
    <div aria-hidden className={`pointer-events-none select-none ${className}`}>
      <svg width="100%" height="64" className={animate ? "thoranam-drop" : ""}>
        <defs>
          <pattern id="thoranam-unit" x="0" y="0" width="128" height="64" patternUnits="userSpaceOnUse">
            <Leaf x={16} y={4} len={40} />
            <line x1={48} y1={4} x2={48} y2={22} stroke="#c9a35a" strokeWidth={1} />
            <Bloom kind="jasmine" x={48} y={20} r={4} />
            <Bloom kind="marigold" x={48} y={32} r={9} />
            <Leaf x={80} y={4} len={46} />
            <line x1={112} y1={4} x2={112} y2={16} stroke="#c9a35a" strokeWidth={1} />
            <Bloom kind="rose" x={112} y={22} r={7} />
            <Bloom kind="jasmine" x={112} y={34} r={4} />
          </pattern>
        </defs>
        <rect x="0" y="0" width="100%" height="64" fill="url(#thoranam-unit)" />
        <rect x="0" y="2" width="100%" height="3" fill="#c9a35a" />
      </svg>
    </div>
  );
}
