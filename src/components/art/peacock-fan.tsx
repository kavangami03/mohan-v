/** Dancing peacock. Each feather is a <g class="pf" data-a="angle"> that GSAP fans open from folded. */
const ROWS = [
  { count: 17, spread: 86, len: 455, s: 1 },
  { count: 14, spread: 78, len: 360, s: 0.9 },
  { count: 11, spread: 70, len: 268, s: 0.78 },
];
const BX = 500;
const BY = 560;

const feathers = ROWS.flatMap((row, r) =>
  Array.from({ length: row.count }, (_, i) => ({
    key: `${r}-${i}`,
    angle: Math.round((-row.spread + (2 * row.spread * i) / (row.count - 1)) * 10) / 10,
    len: row.len,
    s: row.s,
  })),
);

export function PeacockFan({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1000 640" className={className} aria-hidden="true">
      <defs>
        <g id="pf-eye">
          <path d="M0 -64C30 -50 36 -12 0 18C-36 -12 -30 -50 0 -64Z" fill="var(--c-green)" />
          <path d="M0 -54C23 -42 27 -12 0 10C-27 -12 -23 -42 0 -54Z" fill="var(--c-gold)" />
          <ellipse cy="-22" rx="15" ry="20" fill="var(--c-teal-l)" />
          <ellipse cy="-18" rx="10.5" ry="13" fill="var(--c-indigo)" />
          <circle cy="-13" r="4.5" fill="var(--c-teal-dd)" />
        </g>
      </defs>
      {feathers.map((p) => (
        <g key={p.key} className="pf" data-a={p.angle} transform={`rotate(${p.angle} ${BX} ${BY})`}>
          <path
            d={`M${BX} ${BY}L${BX - 20 * p.s} ${BY - p.len + 50}Q${BX} ${BY - p.len - 20} ${BX + 20 * p.s} ${BY - p.len + 50}Z`}
            fill="var(--c-green)"
            opacity="0.78"
          />
          <path d={`M${BX} ${BY}V${BY - p.len + 24}`} stroke="var(--c-green-l)" strokeWidth="2.4" />
          <path
            d={[0.42, 0.55, 0.68, 0.8]
              .map(
                (k) =>
                  `M${BX} ${BY - p.len * k}l${-11 * p.s} -12M${BX} ${BY - p.len * k}l${11 * p.s} -12`,
              )
              .join("")}
            stroke="var(--c-green-l)"
            strokeWidth="1.8"
            opacity="0.8"
          />
          <use href="#pf-eye" transform={`translate(${BX} ${BY - p.len + 22}) scale(${p.s})`} />
        </g>
      ))}
      {/* body */}
      <path
        d="M430 566Q424 470 478 400Q486 330 480 270Q478 232 504 226Q534 226 534 260Q530 330 536 400Q584 470 570 566Q500 610 430 566Z"
        fill="var(--c-indigo)"
      />
      <path
        d="M478 400Q486 330 480 270Q478 232 504 226Q500 320 504 400Q470 480 470 586Q444 578 430 566Q424 470 478 400Z"
        fill="var(--c-teal)"
      />
      <path
        d="M452 480q12 14 24 0q12 14 24 0q12 14 24 0q12 14 24 0M446 514q13 14 26 0q13 14 26 0q13 14 26 0q13 14 26 0M444 548q14 14 28 0q14 14 28 0q14 14 28 0q14 14 28 0"
        fill="none"
        stroke="var(--c-teal-l)"
        strokeWidth="3"
      />
      <path d="M480 262L448 274L482 282Z" fill="var(--c-gold)" />
      <ellipse cx="498" cy="256" rx="11" ry="7" fill="var(--c-khadi)" />
      <circle cx="495" cy="256" r="4.4" fill="var(--c-ink)" />
      {[-34, -14, 6, 26].map((a) => (
        <g key={a} transform={`translate(508 230) rotate(${a})`}>
          <path d="M0 0V-44" stroke="var(--c-teal-l)" strokeWidth="3" />
          <circle cy="-50" r="7" fill="var(--c-gold)" />
        </g>
      ))}
      <path
        d="M470 590V632M470 632l-16 6M470 632l14 6M530 590V632M530 632l-14 6M530 632l16 6"
        stroke="var(--c-gold)"
        strokeWidth="6"
        strokeLinecap="round"
      />
    </svg>
  );
}
