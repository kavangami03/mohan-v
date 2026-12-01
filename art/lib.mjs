/** Drawing helpers for the Rajasthani art set. Everything returns SVG markup strings. */
export const C = {
  maroon9: "#2f0710",
  maroon8: "#4d0c1a",
  maroon7: "#6f1423",
  sindoor: "#a51c2a",
  red: "#c62f2d",
  kesar: "#e0671c",
  marigold: "#f29d1b",
  haldi: "#f8c544",
  gold: "#d8a03c",
  goldL: "#f3d98f",
  goldD: "#99671b",
  pinkL: "#f8dcc8",
  pink: "#eeb39a",
  pinkM: "#dd9079",
  pinkD: "#c06e58",
  pinkDD: "#964a3c",
  teal: "#0f7076",
  tealD: "#084a52",
  tealDD: "#053038",
  tealL: "#5cb3ac",
  indigo: "#232c72",
  indigoD: "#131849",
  indigoL: "#4d5cae",
  green: "#4f7030",
  greenD: "#2c4520",
  greenL: "#93b257",
  khadi: "#fdf4e0",
  khadi2: "#f3e0b6",
  skin: "#c98c5e",
  skinD: "#a86b43",
  skinL: "#dda678",
  ink: "#2a0910",
  hair: "#1d0c10",
  ivory: "#fff8e8",
};
export const n = (v) => +(+v).toFixed(1);
const defs = new Map();
export const svg = (w, h, body) => {
  let d = "";
  for (const [id, m] of defs) if (body.includes(`#${id}"`)) d += m;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${d ? `<defs>${d}</defs>` : ""}${body}</svg>`;
};
export const P = (d, fill = "none", o = "") => `<path d="${d}" fill="${fill}" ${o}/>`;
export const R = (x, y, w, h, fill, o = "") =>
  `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${fill}" ${o}/>`;
export const O = (x, y, r, fill, o = "") =>
  `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${fill}" ${o}/>`;
export const E = (x, y, rx, ry, fill, o = "") =>
  `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" fill="${fill}" ${o}/>`;
export const G = (body, o = "") => `<g ${o}>${body}</g>`;
export const L = (d, stroke, w = 2, o = "") =>
  `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
export const times = (k, f) => Array.from({ length: k }, (_, i) => f(i)).join("");
export function rng(seed) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}
export const pol = (cx, cy, r, deg) => [
  cx + r * Math.cos((deg * Math.PI) / 180),
  cy + r * Math.sin((deg * Math.PI) / 180),
];

/** Multifoil (cusped) arch outline. Returns a path from bottom-left → over the arch → bottom-right. */
export function archPath(cx, baseY, w, springY, topY, lobes = 4, close = true) {
  const x0 = cx - w / 2,
    h = springY - topY;
  const p0 = [x0, springY],
    p1 = [x0, springY - h * 0.62],
    p2 = [cx - w * 0.27, topY + h * 0.16],
    p3 = [cx, topY];
  const at = (t) => {
    const u = 1 - t;
    return [0, 1].map(
      (i) => u * u * u * p0[i] + 3 * u * u * t * p1[i] + 3 * u * t * t * p2[i] + t * t * t * p3[i],
    );
  };
  let d = `M${n(x0)} ${n(baseY)}L${n(x0)} ${n(springY)}`;
  const pts = Array.from({ length: lobes + 1 }, (_, i) => at(i / lobes));
  for (let i = 1; i <= lobes; i++) {
    const a = pts[i - 1],
      b = pts[i],
      ch = Math.hypot(b[0] - a[0], b[1] - a[1]);
    d +=
      i < lobes
        ? `A${n(ch * 0.56)} ${n(ch * 0.56)} 0 0 1 ${n(b[0])} ${n(b[1])}`
        : `C${n(a[0] + ch * 0.05)} ${n(a[1] - ch * 0.55)} ${n(b[0] - ch * 0.25)} ${n(b[1] + ch * 0.28)} ${n(b[0])} ${n(b[1])}`;
  }
  const m = pts.map(([x, y]) => [2 * cx - x, y]).reverse();
  for (let i = 1; i <= lobes; i++) {
    const a = m[i - 1],
      b = m[i],
      ch = Math.hypot(b[0] - a[0], b[1] - a[1]);
    d +=
      i > 1
        ? `A${n(ch * 0.56)} ${n(ch * 0.56)} 0 0 1 ${n(b[0])} ${n(b[1])}`
        : `C${n(a[0] + ch * 0.25)} ${n(a[1] + ch * 0.28)} ${n(b[0] - ch * 0.05)} ${n(b[1] - ch * 0.55)} ${n(b[0])} ${n(b[1])}`;
  }
  return d + `L${n(cx + w / 2)} ${n(baseY)}` + (close ? "Z" : "");
}

export function finial(cx, y, s, fill = C.gold) {
  return (
    P(`M${n(cx - 2 * s)} ${n(y)}h${n(4 * s)}l${n(-0.8 * s)} ${n(-2 * s)}h${n(-2.4 * s)}z`, fill) +
    O(cx, y - 4 * s, 2.4 * s, fill) +
    O(cx, y - 8 * s, 1.5 * s, fill) +
    P(
      `M${n(cx - s)} ${n(y - 9 * s)}Q${n(cx)} ${n(y - 13 * s)} ${n(cx)} ${n(y - 17 * s)}Q${n(cx)} ${n(y - 13 * s)} ${n(cx + s)} ${n(y - 9 * s)}z`,
      fill,
    )
  );
}
/** Ribbed onion dome sitting on baseY */
export function dome(cx, baseY, w, h, fill, dark, o = {}) {
  const r = w / 2;
  const shape = (k) =>
    `M${n(cx - r * k)} ${n(baseY)}C${n(cx - r * 1.24 * k)} ${n(baseY - h * 0.42)} ${n(cx - r * 0.62 * k)} ${n(baseY - h * 0.8)} ${n(cx)} ${n(baseY - h)}C${n(cx + r * 0.62 * k)} ${n(baseY - h * 0.8)} ${n(cx + r * 1.24 * k)} ${n(baseY - h * 0.42)} ${n(cx + r * k)} ${n(baseY)}Z`;
  let s = P(shape(1), fill);
  if (o.ribs !== 0)
    s += [0.66, 0.3]
      .map((k) => L(shape(k).replace("Z", ""), dark, Math.max(1, w / 60), 'opacity=".5"'))
      .join("");
  s += P(
    `M${n(cx)} ${n(baseY - h)}C${n(cx + r * 0.62)} ${n(baseY - h * 0.8)} ${n(cx + r * 1.24)} ${n(baseY - h * 0.42)} ${n(cx + r)} ${n(baseY)}L${n(cx + r * 0.62)} ${n(baseY)}C${n(cx + r * 0.84)} ${n(baseY - h * 0.42)} ${n(cx + r * 0.42)} ${n(baseY - h * 0.8)} ${n(cx)} ${n(baseY - h)}Z`,
    dark,
    'opacity=".22"',
  );
  // lotus collar
  const k = Math.max(5, Math.round(w / 14));
  s += times(k, (i) => {
    const x = cx - r + (w / k) * (i + 0.5);
    return P(
      `M${n(x - w / k / 2)} ${n(baseY)}Q${n(x)} ${n(baseY - h * 0.16)} ${n(x + w / k / 2)} ${n(baseY)}z`,
      dark,
      'opacity=".45"',
    );
  });
  if (o.finial !== 0) s += finial(cx, baseY - h + 2, Math.max(0.8, w / 46), o.gold || C.gold);
  return s;
}
/** Pavilion: dome on columns with cusped arches */
export function chhatri(
  cx,
  baseY,
  w,
  h,
  col,
  dark,
  domeC = C.gold,
  domeD = C.goldD,
  open = null,
  bays = 3,
) {
  const colH = h * 0.42,
    eave = h * 0.07,
    domeH = h * 0.42,
    top = baseY - colH;
  let s = R(cx - w * 0.54, baseY - h * 0.05, w * 1.08, h * 0.05, dark);
  if (open) s += R(cx - w * 0.46, top, w * 0.92, colH, open);
  // arcade wall with holes
  const bw = (w * 0.94) / bays;
  let d = `M${n(cx - w * 0.47)} ${n(baseY)}V${n(top)}H${n(cx + w * 0.47)}V${n(baseY)}Z`;
  for (let i = 0; i < bays; i++)
    d += archPath(
      cx - w * 0.47 + bw * (i + 0.5),
      baseY,
      bw * 0.78,
      baseY - colH * 0.5,
      top + colH * 0.12,
      3,
    );
  s += P(d, col, 'fill-rule="evenodd"');
  s += P(
    `M${n(cx - w * 0.64)} ${n(top)}L${n(cx - w * 0.5)} ${n(top - eave)}H${n(cx + w * 0.5)}L${n(cx + w * 0.64)} ${n(top)}Z`,
    dark,
  );
  s += R(cx - w * 0.47, top - eave * 1.7, w * 0.94, eave * 0.8, col);
  return s + dome(cx, top - eave * 1.6, w * 0.84, domeH, domeC, domeD);
}
/** Kangura parapet */
export function merlons(x, y, w, size, fill) {
  const k = Math.max(1, Math.round(w / size)),
    s = w / k;
  let d = `M${n(x)} ${n(y)}`;
  for (let i = 0; i < k; i++) {
    const a = x + i * s;
    d += `L${n(a + s * 0.1)} ${n(y - s * 0.5)}Q${n(a + s * 0.12)} ${n(y - s * 0.85)} ${n(a + s * 0.5)} ${n(y - s * 1.15)}Q${n(a + s * 0.88)} ${n(y - s * 0.85)} ${n(a + s * 0.9)} ${n(y - s * 0.5)}L${n(a + s)} ${n(y)}`;
  }
  return P(d + "Z", fill);
}
/** Projecting balcony window with bangla roof */
export function jharokha(
  cx,
  baseY,
  w,
  h,
  col,
  dark,
  light,
  inside,
  roof = C.gold,
  roofD = C.goldD,
) {
  const top = baseY - h,
    rw = w * 1.22,
    rh = h * 0.2;
  let s = P(
    `M${n(cx - w / 2)} ${n(baseY)}L${n(cx - w * 0.24)} ${n(baseY + h * 0.22)}H${n(cx + w * 0.24)}L${n(cx + w / 2)} ${n(baseY)}Z`,
    dark,
  );
  s += times(3, (i) =>
    L(
      `M${n(cx - w * (0.36 - 0.05 * i))} ${n(baseY + h * 0.06 * (i + 1))}H${n(cx + w * (0.36 - 0.05 * i))}`,
      light,
      1.2,
      'opacity=".6"',
    ),
  );
  s += R(cx - w / 2, top + rh, w, h - rh, col);
  s += P(archPath(cx, baseY - h * 0.26, w * 0.62, baseY - h * 0.5, top + rh * 1.25, 3), inside);
  s += L(
    archPath(cx, baseY - h * 0.26, w * 0.72, baseY - h * 0.5, top + rh * 1.02, 3, false),
    light,
    1.4,
    'opacity=".8"',
  );
  s +=
    R(cx - w * 0.55, baseY - h * 0.28, w * 1.1, h * 0.05, dark) +
    R(cx - w * 0.5, baseY - h * 0.23, w, h * 0.23, col);
  const jk = 6;
  s += times(jk, (i) =>
    P(
      `M${n(cx - w * 0.42 + ((w * 0.84) / jk) * i)} ${n(baseY - h * 0.03)}v${n(-h * 0.1)}q${n(w * 0.07)} ${n(-h * 0.1)} ${n(w * 0.11)} 0v${n(h * 0.1)}z`,
      dark,
      'opacity=".5"',
    ),
  );
  s += P(
    `M${n(cx - rw / 2)} ${n(top + rh * 1.15)}Q${n(cx - rw * 0.36)} ${n(top + rh * 0.1)} ${n(cx)} ${n(top - rh * 0.25)}Q${n(cx + rw * 0.36)} ${n(top + rh * 0.1)} ${n(cx + rw / 2)} ${n(top + rh * 1.15)}Q${n(cx)} ${n(top + rh * 0.3)} ${n(cx - rw / 2)} ${n(top + rh * 1.15)}Z`,
    roof,
  );
  s += P(
    `M${n(cx - rw * 0.46)} ${n(top + rh * 1.1)}Q${n(cx)} ${n(top + rh * 0.3)} ${n(cx + rw * 0.46)} ${n(top + rh * 1.1)}Z`,
    roofD,
  );
  return s + finial(cx, top - rh * 0.1, Math.max(0.6, w / 70), roof);
}
/** Palace wall block with floors of arched windows */
export function block(x, y, w, h, o) {
  const { col, dark, light, inside, lit, r, floors = 2, win = 46, mer = 18 } = o;
  let s = R(x, y, w, h, col) + merlons(x, y, w, mer, col);
  s += R(x - 4, y, w + 8, 5, dark) + R(x, y + 8, w, 3, light, 'opacity=".7"');
  const fh = (h - 26) / floors;
  for (let f = 0; f < floors; f++) {
    const fy = y + 22 + f * fh,
      k = Math.max(1, Math.floor(w / win)),
      bw = w / k;
    for (let i = 0; i < k; i++) {
      const cx = x + bw * (i + 0.5),
        ww = bw * 0.46,
        wb = fy + fh * 0.76;
      s += P(
        archPath(cx, wb, ww * 1.42, fy + fh * 0.46, fy + fh * 0.08, 3),
        light,
        'opacity=".55"',
      );
      s += P(archPath(cx, wb, ww, fy + fh * 0.48, fy + fh * 0.17, 3), r() > 0.55 ? lit : inside);
      if (bw > 30) s += R(cx - ww * 0.8, wb, ww * 1.6, fh * 0.05, dark);
    }
    s += R(x, fy + fh * 0.9, w, 3, dark, 'opacity=".6"');
    s += times(Math.floor(w / 12), (i) =>
      O(x + 6 + i * 12, fy + fh * 0.9 + 8, 1.6, dark, 'opacity=".55"'),
    );
  }
  return s;
}
export function marigold(cx, cy, r, a = C.marigold, b = C.kesar, c = C.haldi) {
  const id = `m${(a + b + c).replace(/#/g, "")}`;
  if (!defs.has(id)) {
    const ring = (k, rr, pr, f) =>
      times(k, (i) => {
        const [x, y] = pol(0, 0, rr, (360 / k) * i);
        return O(x, y, pr, f);
      });
    defs.set(
      id,
      `<g id="${id}">${ring(13, 14.4, 5.4, b) + O(0, 0, 14.8, b) + ring(11, 10, 4.6, a) + O(0, 0, 10, a) + ring(8, 5.6, 3.2, c) + O(0, 0, 4.4, a)}</g>`,
    );
  }
  return `<use href="#${id}" transform="translate(${n(cx)} ${n(cy)}) scale(${(r / 20).toFixed(2)})"/>`;
}
export const leaf = (x, y, len, w, deg, fill, vein) =>
  G(
    P(
      `M0 0C${n(w)} ${n(len * 0.25)} ${n(w * 0.7)} ${n(len * 0.7)} 0 ${n(len)}C${n(-w * 0.7)} ${n(len * 0.7)} ${n(-w)} ${n(len * 0.25)} 0 0Z`,
      fill,
    ) + L(`M0 ${n(len * 0.08)}V${n(len * 0.85)}`, vein, 1.2),
    `transform="translate(${n(x)} ${n(y)}) rotate(${deg})"`,
  );
export function lotus(cx, y, w, a = C.pink, b = C.pinkM, c = C.khadi) {
  const pet = (dx, len, wd, rot, f) =>
    P(
      `M0 0C${n(-wd)} ${n(-len * 0.35)} ${n(-wd * 0.7)} ${n(-len * 0.8)} 0 ${n(-len)}C${n(wd * 0.7)} ${n(-len * 0.8)} ${n(wd)} ${n(-len * 0.35)} 0 0Z`,
      f,
      `transform="translate(${n(cx + dx)} ${n(y)}) rotate(${rot})"`,
    );
  const l = w * 0.5;
  return (
    [-62, 62].map((r) => pet(r * 0.002 * w, l * 0.95, l * 0.2, r, b)).join("") +
    [-38, 38].map((r) => pet(0, l, l * 0.23, r, a)).join("") +
    [-18, 18].map((r) => pet(0, l * 1.02, l * 0.23, r, b)).join("") +
    pet(0, l * 1.06, l * 0.24, 0, a) +
    pet(0, l * 0.7, l * 0.1, 0, c)
  );
}
/** Paisley (kairi) */
export function kairi(x, y, s, rot, fill, line, dot) {
  return G(
    P(
      "M0 40C-26 40 -34 14 -24 -8C-14 -30 6 -44 26 -40C10 -34 14 -22 22 -10C36 12 26 40 0 40Z",
      fill,
    ) +
      L("M0 31C-17 31 -23 12 -16 -5C-11 -17 -2 -24 8 -28", line, 2.4) +
      O(0, 14, 7, dot) +
      times(6, (i) => {
        const [a, b] = pol(0, 14, 12, i * 60);
        return O(a, b, 2.2, line);
      }) +
      O(-5, -10, 2.6, line),
    `transform="translate(${n(x)} ${n(y)}) rotate(${rot}) scale(${s})"`,
  );
}
export function mandala(cx, cy, r, o = {}) {
  const { a = C.gold, b = C.goldL, sw = 2, k = 24, fill = false } = o;
  let s = "";
  const petal = (r1, r2, w, deg) => {
    const [x1, y1] = pol(cx, cy, r1, deg),
      [x2, y2] = pol(cx, cy, r2, deg),
      [c1x, c1y] = pol(cx, cy, (r1 + r2) * 0.52, deg - w),
      [c2x, c2y] = pol(cx, cy, (r1 + r2) * 0.52, deg + w);
    return `M${n(x1)} ${n(y1)}Q${n(c1x)} ${n(c1y)} ${n(x2)} ${n(y2)}Q${n(c2x)} ${n(c2y)} ${n(x1)} ${n(y1)}Z`;
  };
  const ring = (rr, w = sw, c = a) =>
    `<circle cx="${cx}" cy="${cy}" r="${n(r * rr)}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
  const petals = (kk, r1, r2, w, c, off = 0) => {
    let d = "";
    for (let i = 0; i < kk; i++) d += petal(r * r1, r * r2, w, (360 / kk) * (i + off));
    return fill ? P(d, c, 'opacity=".9"') : L(d, c, sw);
  };
  const dots = (kk, rr, dr, c, off = 0) =>
    times(kk, (i) => {
      const [x, y] = pol(cx, cy, r * rr, (360 / kk) * (i + off));
      return O(x, y, r * dr, c);
    });
  s +=
    petals(k, 0.8, 1, 360 / k / 2.1, a) +
    ring(0.8) +
    ring(0.77, sw * 0.6, b) +
    dots(k * 2, 0.735, 0.012, b) +
    ring(0.7, sw * 0.6, b);
  s +=
    petals(k / 2, 0.46, 0.7, 360 / k / 1.05, a) +
    petals(k / 2, 0.5, 0.66, 360 / k / 1.9, b) +
    petals(k / 2, 0.55, 0.7, 360 / k / 2.6, b, 0.5) +
    ring(0.46) +
    ring(0.43, sw * 0.6, b);
  s +=
    dots(k, 0.4, 0.012, a) +
    petals(k / 2, 0.2, 0.38, 12, a) +
    petals(k / 2, 0.2, 0.33, 7, b, 0.5) +
    ring(0.2) +
    petals(8, 0, 0.18, 22, b);
  return s;
}
