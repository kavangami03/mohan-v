/** Lotus seen from above. Petal rings ("lb-ring") bloom outwards with the loading progress. */
const RINGS = [
  {
    count: 16,
    inner: 120,
    outer: 372,
    width: 64,
    fill: "var(--c-sindoor)",
    edge: "var(--c-gold)",
    vein: "var(--c-kesar)",
    turn: 0,
  },
  {
    count: 12,
    inner: 90,
    outer: 300,
    width: 72,
    fill: "var(--c-red)",
    edge: "var(--c-gold-l)",
    vein: "var(--c-marigold)",
    turn: 15,
  },
  {
    count: 10,
    inner: 70,
    outer: 228,
    width: 66,
    fill: "var(--c-kesar)",
    edge: "var(--c-gold-l)",
    vein: "var(--c-haldi)",
    turn: 0,
  },
];

const petal = (inner: number, outer: number, w: number) => {
  const mid = inner + (outer - inner) * 0.52;
  return `M0 ${-inner}C${-w * 0.7} ${-inner - 20} ${-w} ${-mid} 0 ${-outer}C${w} ${-mid} ${w * 0.7} ${-inner - 20} 0 ${-inner}Z`;
};

export function LotusBloom({ className, label }: { className?: string; label: string }) {
  return (
    <svg viewBox="-400 -400 800 800" className={className} aria-hidden="true">
      {RINGS.map((r, i) => (
        <g key={i} className="lb-ring">
          {Array.from({ length: r.count }, (_, n) => (
            <g key={n} transform={`rotate(${r.turn + (360 / r.count) * n})`}>
              <path
                d={petal(r.inner, r.outer, r.width)}
                fill={r.fill}
                stroke={r.edge}
                strokeWidth="4"
              />
              <path
                d={`M0 ${-r.inner - 34}V${-r.outer + 46}`}
                stroke={r.vein}
                strokeWidth="5"
                strokeLinecap="round"
              />
            </g>
          ))}
        </g>
      ))}
      <g className="lb-core">
        <circle r="128" fill="var(--c-maroon)" stroke="var(--c-gold)" strokeWidth="8" />
        <circle
          r="108"
          fill="none"
          stroke="var(--c-gold-l)"
          strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray="0.1 22.6"
        />
        <text y="22" textAnchor="middle" fontSize="66" fill="var(--c-gold-l)">
          {label}
        </text>
      </g>
    </svg>
  );
}
