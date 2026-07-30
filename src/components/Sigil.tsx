"use client";

/**
 * A procedural line-art glyph, one per project.
 *
 * Every project gets a distinct mark without me drawing four illustrations or
 * shipping four image files: the geometry is derived from a hash of the project
 * id, so the same project always produces the same sigil, and it's an inline
 * SVG so it costs nothing to load and scales to any size.
 *
 * Visually it's a companion to the armillary sphere in the hero — same
 * concentric-instrument vocabulary, flattened to 2D.
 */

/** Deterministic string hash (FNV-1a). Same id in, same glyph out. */
function hash(str: string) {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return Math.abs(h);
}

/**
 * Rounds a coordinate to a fixed-precision *string*.
 *
 * Necessary, not cosmetic: React serialises a JS number attribute using the
 * host's float-to-string conversion, and Node and the browser disagree on the
 * last digit (…86697 vs …866972). That mismatch trips a hydration error on
 * every tick in the glyph. Emitting a string we control sidesteps it.
 */
const f = (n: number) => n.toFixed(3);

export function Sigil({
  id,
  size = 120,
  className = "",
}: {
  id: string;
  size?: number;
  className?: string;
}) {
  const h = hash(id);

  // Pull every varying parameter off different bytes of the hash.
  const sides = 3 + (h % 5); // 3–7-sided core polygon
  const ticks = 12 + ((h >> 3) % 20); // radial tick count
  const rot = (h >> 7) % 360; // base rotation
  const arcGap = 12 + ((h >> 11) % 26); // dash length on the outer ring
  const dotAngle = ((h >> 5) % 360) * (Math.PI / 180);
  const innerR = 14 + ((h >> 13) % 8);

  const C = 50; // centre of the 100×100 viewBox

  // Core polygon points.
  const poly = Array.from({ length: sides }, (_, i) => {
    const a = (i / sides) * Math.PI * 2 - Math.PI / 2 + (rot * Math.PI) / 180;
    return `${f(C + Math.cos(a) * innerR)},${f(C + Math.sin(a) * innerR)}`;
  }).join(" ");

  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      aria-hidden="true"
      className={`shrink-0 overflow-visible ${className}`}
      fill="none"
    >
      {/* Outer dashed ring — turns slowly, and faster on hover of the row. */}
      <g className="origin-center [animation:rotate360_24s_linear_infinite] group-hover:[animation-duration:6s]">
        <circle
          cx={C}
          cy={C}
          r={44}
          stroke="currentColor"
          strokeOpacity={0.35}
          strokeWidth={0.6}
          strokeDasharray={`${arcGap} ${arcGap * 0.55}`}
        />
      </g>

      {/* Radial ticks, static: they act as the fixed scale the rest moves against. */}
      <g stroke="currentColor" strokeOpacity={0.22} strokeWidth={0.5}>
        {Array.from({ length: ticks }, (_, i) => {
          const a = (i / ticks) * Math.PI * 2;
          const long = i % 4 === 0;
          const r1 = long ? 30 : 34;
          return (
            <line
              key={i}
              x1={f(C + Math.cos(a) * r1)}
              y1={f(C + Math.sin(a) * r1)}
              x2={f(C + Math.cos(a) * 37)}
              y2={f(C + Math.sin(a) * 37)}
            />
          );
        })}
      </g>

      {/* Counter-rotating mid ring. */}
      <g className="origin-center [animation:rotate360_16s_linear_infinite_reverse] group-hover:[animation-duration:4s]">
        <circle
          cx={C}
          cy={C}
          r={26}
          stroke="currentColor"
          strokeOpacity={0.3}
          strokeWidth={0.6}
          strokeDasharray="3 5"
        />
        {/* The one signal-coloured element: a marker riding the mid ring. */}
        <circle
          cx={f(C + Math.cos(dotAngle) * 26)}
          cy={f(C + Math.sin(dotAngle) * 26)}
          r={1.9}
          fill="#ff3b0f"
        />
      </g>

      {/* Core polygon. */}
      <polygon
        points={poly}
        stroke="currentColor"
        strokeOpacity={0.65}
        strokeWidth={0.7}
        className="origin-center transition-transform duration-700 group-hover:scale-110"
        style={{ transitionTimingFunction: "cubic-bezier(.16,1,.3,1)" }}
      />

      {/* Crosshair through the middle. */}
      <g stroke="currentColor" strokeOpacity={0.28} strokeWidth={0.5}>
        <line x1={C - 6} y1={C} x2={C + 6} y2={C} />
        <line x1={C} y1={C - 6} x2={C} y2={C + 6} />
      </g>
    </svg>
  );
}
