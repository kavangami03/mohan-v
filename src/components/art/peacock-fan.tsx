import { Art } from "@/components/ui";

/** Dancing peacock. Every feather (data-a = its angle) swings open from a folded tail. */
const ROWS = [
  { count: 19, spread: 86, len: 74 },
  { count: 16, spread: 78, len: 58 },
  { count: 13, spread: 70, len: 43 },
];
const feathers = ROWS.flatMap((row, r) =>
  Array.from({ length: row.count }, (_, i) => ({
    key: `${r}-${i}`,
    angle: Math.round((-row.spread + (2 * row.spread * i) / (row.count - 1)) * 10) / 10,
    len: row.len,
  })),
);

export function PeacockFan({ className = "" }: { className?: string }) {
  return (
    <div className={`fan ${className}`} aria-hidden="true">
      {feathers.map((p) => (
        <div
          key={p.key}
          className="pf"
          data-a={p.angle}
          style={{ height: `${p.len}%`, transform: `rotate(${p.angle}deg)` }}
        >
          <Art name="feather" w={110} h={458} />
        </div>
      ))}
      <Art name="peacock-body" className="fan-body" w={300} h={627} />
    </div>
  );
}
