/** Line mandala drawn ring by ring (class "ml" on each stroke). Pure and deterministic. */
const f = (v: number) => Math.round(v * 10) / 10;
const polar = (r: number, deg: number) => [
  f(400 + r * Math.cos((deg * Math.PI) / 180)),
  f(400 + r * Math.sin((deg * Math.PI) / 180)),
];

function petals(count: number, r1: number, r2: number, spread: number, offset = 0) {
  let d = "";
  for (let i = 0; i < count; i++) {
    const a = (360 / count) * (i + offset);
    const [x1, y1] = polar(r1, a);
    const [x2, y2] = polar(r2, a);
    const [l, m] = polar(r1 + (r2 - r1) * 0.5, a - spread);
    const [p, q] = polar(r1 + (r2 - r1) * 0.5, a + spread);
    d += `M${x1} ${y1}Q${l} ${m} ${x2} ${y2}Q${p} ${q} ${x1} ${y1}`;
  }
  return d;
}

const RINGS = [
  { d: petals(32, 326, 388, 5.2), w: 2.4 },
  { d: petals(16, 250, 316, 10), w: 2.4 },
  { d: petals(16, 264, 302, 5), w: 1.6 },
  { d: petals(16, 262, 312, 4, 0.5), w: 1.6 },
];

export function Mandala({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 800 800"
      className={className}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
    >
      {RINGS.map((r, i) => (
        <path key={i} className="ml" d={r.d} strokeWidth={r.w} />
      ))}
      {[324, 316, 246, 238].map((r, i) => (
        <circle key={r} className="ml" cx="400" cy="400" r={r} strokeWidth={i % 2 ? 1.4 : 3} />
      ))}
      <circle
        className="ml-dots"
        cx="400"
        cy="400"
        r="226"
        strokeWidth="7"
        strokeLinecap="round"
        strokeDasharray="0.1 23.6"
      />
    </svg>
  );
}
