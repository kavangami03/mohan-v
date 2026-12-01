import { phereBody } from "./emblems.mjs";
import {
  C,
  n,
  svg,
  P,
  R,
  O,
  E,
  G,
  L,
  times,
  rng,
  pol,
  archPath,
  finial,
  dome,
  chhatri,
  merlons,
  jharokha,
  block,
  marigold,
  leaf,
} from "./lib.mjs";

/* ── Hero: distant hills ── */
export function heroHills() {
  const ridge = (y, amp, seed, fill) => {
    const r = rng(seed);
    let d = `M0 600L0 ${y}`;
    let x = 0;
    while (x < 2400) {
      const w = 180 + r() * 160;
      d += `Q${n(x + w / 2)} ${n(y - amp * (0.5 + r()))} ${n(x + w)} ${n(y - amp * 0.15 * r())}`;
      x += w;
    }
    return P(d + "L2500 600Z", fill);
  };
  const c = "#b5646a";
  return svg(
    2400,
    600,
    ridge(330, 190, 7, "#d98c84") +
      ridge(400, 150, 23, "#c4716f") +
      G(
        R(1740, 258, 210, 60, c) +
          merlons(1740, 258, 210, 15, c) +
          R(1790, 226, 46, 60, c) +
          merlons(1790, 226, 46, 12, c) +
          dome(1890, 258, 44, 40, c, "#a9595f", { gold: c }) +
          dome(1813, 220, 30, 26, c, "#a9595f", { gold: c }),
      ) +
      ridge(470, 110, 41, "#a9595f"),
  );
}

/* ── Hero: pale city on the ghats ── */
export function heroCity() {
  const r = rng(99);
  const o = {
    col: "#e2a08d",
    dark: "#b96f62",
    light: "#f6d3bd",
    inside: "#8a4650",
    lit: "#f7c65a",
    r,
    win: 34,
    mer: 14,
  };
  let s = "";
  const B = (x, w, h, f) => (s += block(x, 620 - h, w, h + 20, { ...o, floors: f }));
  const ch = (x, y, w, h) =>
    (s += chhatri(x, y, w, h, "#e2a08d", "#b96f62", "#f0bf9f", "#b96f62", "#8a4650"));
  B(40, 220, 190, 2);
  B(280, 160, 270, 3);
  B(460, 240, 210, 2);
  B(1700, 240, 220, 2);
  B(1960, 170, 290, 3);
  B(2150, 220, 200, 2);
  ch(360, 350, 110, 130);
  ch(150, 430, 90, 100);
  ch(2045, 330, 120, 140);
  ch(2260, 420, 90, 100);
  s +=
    dome(580, 410, 110, 90, "#f0bf9f", "#b96f62") + dome(1820, 400, 110, 90, "#f0bf9f", "#b96f62");
  const tree = (x, y, sc) =>
    G(
      times(7, (i) =>
        O(
          [-30, -8, 16, 34, -20, 8, 26][i],
          [-30, -46, -44, -26, -14, -18, -8][i],
          24,
          i % 2 ? "#5f7a3a" : "#4f6a34",
        ),
      ) + R(-5, -8, 10, 40, "#6b3b34"),
      `transform="translate(${x} ${y}) scale(${sc})"`,
    );
  s +=
    tree(250, 600, 1.1) +
    tree(730, 610, 1) +
    tree(1660, 608, 1.1) +
    tree(2140, 604, 1) +
    tree(20, 606, 1.2) +
    tree(2390, 606, 1.2);
  return svg(2400, 640, s);
}

/* ── Hero: the lake palace ── */
export function heroPalace() {
  const r = rng(5);
  const o = {
    col: "#f9e3cb",
    dark: "#c98a63",
    light: "#fffaf0",
    inside: "#7a2c3a",
    lit: "#f8c147",
    r,
    win: 44,
    mer: 18,
  };
  const o2 = { ...o, col: "#f3cfb0", dark: "#b9744f" };
  const base = 900;
  let s = "";
  const ch = (x, y, w, h, c = o.col, d = o.dark) =>
    chhatri(x, y, w, h, c, d, "#fff3dc", "#d9a36b", o.inside);
  s +=
    block(150, base - 190, 260, 190, { ...o2, floors: 2 }) +
    block(1490, base - 190, 260, 190, { ...o2, floors: 2 });
  s +=
    ch(200, base - 205, 92, 120, o2.col, o2.dark) + ch(1700, base - 205, 92, 120, o2.col, o2.dark);
  s +=
    block(330, base - 290, 260, 290, { ...o, floors: 3 }) +
    block(1310, base - 290, 260, 290, { ...o, floors: 3 });
  s += ch(380, base - 306, 106, 142) + ch(1520, base - 306, 106, 142);
  s +=
    block(540, base - 430, 170, 430, { ...o2, floors: 4 }) +
    block(1190, base - 430, 170, 430, { ...o2, floors: 4 });
  s +=
    ch(625, base - 448, 176, 205, o2.col, o2.dark) +
    ch(1275, base - 448, 176, 205, o2.col, o2.dark);
  s += block(690, base - 360, 520, 360, { ...o, floors: 3, win: 52 });
  s += block(790, base - 520, 320, 180, { ...o2, floors: 2, win: 46 });
  s +=
    ch(830, base - 536, 96, 122, o2.col, o2.dark) + ch(1070, base - 536, 96, 122, o2.col, o2.dark);
  s +=
    R(868, base - 590, 164, 72, o.col) +
    times(5, (i) =>
      P(
        archPath(888 + i * 31, base - 530, 20, base - 552, base - 574, 3),
        i % 2 ? o.inside : o.lit,
      ),
    ) +
    R(864, base - 594, 172, 4, o.dark) +
    merlons(868, base - 590, 164, 16, o.col) +
    ch(950, base - 604, 196, 240);
  const jh = (x, y, w, h, a = "#fff3dc", b = "#d9a36b") =>
    jharokha(x, y, w, h, o.col, o.dark, o.light, o.inside, a, b);
  s +=
    jh(625, base - 250, 92, 130) +
    jh(1275, base - 250, 92, 130) +
    jh(950, base - 372, 120, 140, C.goldL, C.gold);
  // grand gate
  s +=
    R(850, base - 250, 200, 250, o2.col) +
    L(archPath(950, base, 172, base - 130, base - 232, 5, false), o.light, 6) +
    P(archPath(950, base, 152, base - 120, base - 218, 5), "#5a1626") +
    P(archPath(950, base, 112, base - 100, base - 180, 4), "#f8c147", 'opacity=".9"') +
    P(archPath(950, base, 76, base - 84, base - 148, 4), "#fff0bd");
  s += [780, 1120]
    .map(
      (x) =>
        P(archPath(x, base, 96, base - 84, base - 160, 4), "#5a1626") +
        P(archPath(x, base, 64, base - 66, base - 126, 3), "#f3a93a"),
    )
    .join("");
  // ghats
  s +=
    times(5, (i) =>
      R(420 - i * 46, base + i * 13, 1060 + i * 92, 13, i % 2 ? "#e6b891" : "#f5d6b4"),
    ) +
    R(90, base, 340, 18, "#e6b891") +
    R(1470, base, 340, 18, "#e6b891");
  s += times(
    9,
    (i) =>
      O(470 + i * 120, base - 4, 4, C.goldL) +
      P(`M${466 + i * 120} ${base - 6}q4 -14 8 0z`, C.kesar),
  );
  const mango = (x, y, k) =>
    G(
      times(9, (i) =>
        O(
          [-36, -12, 14, 38, -26, 4, 30, -8, 18][i],
          [-34, -52, -54, -32, -16, -24, -14, -68, -70][i],
          24,
          i % 2 ? "#557333" : "#44612c",
        ),
      ) + R(-6, -10, 12, 44, "#6b2f2a"),
      `transform="translate(${x} ${y}) scale(${k})"`,
    );
  const palm = (x, y, h) =>
    G(
      L(`M0 0Q${-h * 0.06} ${-h * 0.5} ${h * 0.02} ${-h}`, "#8a4a35", 7) +
        [-150, -118, -90, -60, -30, -175, -5]
          .map((a) => {
            const [px, py] = pol(0, -h, h * 0.34, a);
            return P(
              `M${n(h * 0.02)} ${-h}Q${n(px * 0.55)} ${n(-h + (py + h) * 0.55 - h * 0.12)} ${n(px)} ${n(py + h * 0.06)}Q${n(px * 0.5)} ${n(-h + (py + h) * 0.4)} ${n(h * 0.02)} ${-h}Z`,
              "#44612c",
            );
          })
          .join(""),
      `transform="translate(${x} ${y})"`,
    );
  s +=
    palm(470, base + 4, 190) +
    palm(1430, base + 4, 190) +
    palm(250, base + 6, 150) +
    palm(1660, base + 6, 150) +
    mango(300, base - 6, 0.95) +
    mango(1600, base - 6, 0.95) +
    mango(150, base - 2, 0.8) +
    mango(1750, base - 2, 0.8);
  return svg(1900, 970, s);
}

/* ── Baradari: foreground pavilion with cusped openings. The centre opening fits a phone. ── */
export function heroBaradari() {
  const W = 4200,
    H = 1600,
    cx = W / 2,
    cw = 760,
    sw = 560,
    gap = 150;
  const sx = cw / 2 + gap + sw / 2,
    sx2 = sx + sw + gap;
  const wall = "#7a1626",
    wallD = "#5a0f1e",
    wallL = "#a02a36",
    gold = C.gold,
    goldL = C.goldL;
  let hole = `M0 0H${W}V${H}H0Z`;
  const arches = [
    [cx, cw, 640, 130, 7],
    [cx - sx, sw, 720, 320, 6],
    [cx + sx, sw, 720, 320, 6],
    [cx - sx2, sw, 720, 320, 6],
    [cx + sx2, sw, 720, 320, 6],
  ];
  for (const [x, w, sp, tp, l] of arches) hole += archPath(x, H - 110, w, sp, tp, l);
  let s = P(hole, wall, 'fill-rule="evenodd"');
  for (const [x, w, sp, tp, l] of arches) {
    s +=
      L(archPath(x, H - 110, w + 10, sp, tp - 8, l, false), gold, 7) +
      L(archPath(x, H - 110, w + 46, sp, tp - 34, l, false), goldL, 2.2, 'opacity=".85"') +
      L(archPath(x, H - 110, w + 70, sp, tp - 54, l, false), gold, 5, 'stroke-dasharray="0.1 14"');
    for (const m of [-1, 1]) {
      const bx = x + m * w * 0.39,
        by = tp + (sp - tp) * 0.04,
        k = w > 700 ? 1 : 0.82;
      s += G(
        L("M0 0C-30 -46 -84 -44 -104 -8C-118 20 -96 46 -70 34C-52 24 -60 2 -76 8", gold, 4) +
          L("M0 0C12 -50 52 -78 92 -60", gold, 3.4) +
          L("M-6 -6C-34 -80 -10 -118 34 -124", gold, 3.4) +
          [
            [-104, -8, 150],
            [92, -60, -60],
            [34, -124, -80],
            [-40, -46, 190],
            [40, -62, -120],
          ]
            .map(([a, b, d]) => leaf(a, b, 34, 12, d, goldL, gold))
            .join("") +
          marigold(0, 0, 30, C.kesar, C.sindoor, C.haldi) +
          marigold(62, -96, 15, C.marigold, C.kesar) +
          marigold(-78, -56, 14, C.marigold, C.kesar),
        `transform="translate(${n(bx)} ${n(by)}) scale(${m * k} ${k})"`,
      );
    }
  }
  const cols = [
    cx - cw / 2 - gap / 2,
    cx + cw / 2 + gap / 2,
    cx - sx - sw / 2 - gap / 2,
    cx + sx + sw / 2 + gap / 2,
    cx - sx2 - sw / 2 - gap / 2,
    cx + sx2 + sw / 2 + gap / 2,
  ];
  for (const x of cols) {
    const y0 = 700,
      y1 = H - 110;
    s +=
      R(x - 34, y0, 68, y1 - y0, wallL) +
      R(x - 34, y0, 14, y1 - y0, "#b9424a") +
      R(x + 18, y0, 16, y1 - y0, wallD) +
      times(3, (i) => L(`M${x - 16 + i * 12} ${y0 + 90}V${y1 - 150}`, wallD, 2.4, 'opacity=".7"'));
    s +=
      P(`M${x - 64} ${y0}H${x + 64}L${x + 42} ${y0 + 34}H${x - 42}Z`, gold) +
      R(x - 42, y0 + 34, 84, 12, C.goldD) +
      times(5, (i) => P(`M${x - 40 + i * 16} ${y0 + 46}q8 34 16 0z`, gold));
    s +=
      P(
        `M${x - 40} ${y1 - 130}Q${x - 62} ${y1 - 80} ${x - 44} ${y1 - 34}H${x + 44}Q${x + 62} ${y1 - 80} ${x + 40} ${y1 - 130}Z`,
        gold,
      ) +
      times(3, (i) =>
        P(`M${x - 34 + i * 23} ${y1 - 36}q11.5 -84 23 0z`, C.goldD, 'opacity=".75"'),
      ) +
      R(x - 60, y1 - 36, 120, 36, C.goldD) +
      R(x - 60, y1 - 36, 120, 8, goldL);
    s += R(x - 34, 1010, 68, 14, gold) + O(x, 1017, 20, gold) + O(x, 1017, 11, C.sindoor);
  }
  for (const x of [cx - sx, cx + sx, cx - sx2, cx + sx2])
    s +=
      G(
        `<circle r="62" fill="${wallD}" stroke="${gold}" stroke-width="5"/><circle r="48" fill="none" stroke="${goldL}" stroke-width="5" stroke-dasharray=".1 12" stroke-linecap="round"/>` +
          times(12, (i) =>
            P(
              "M0 -10C-9 -22 -8 -34 0 -42C8 -34 9 -22 0 -10Z",
              i % 2 ? gold : C.kesar,
              `transform="rotate(${i * 30})"`,
            ),
          ) +
          O(0, 0, 10, goldL),
        `transform="translate(${x} 186)"`,
      ) +
      [-1, 1]
        .map((m) =>
          G(
            L("M78 0C120 -26 150 24 196 0C214 -10 226 8 214 16", gold, 4) +
              leaf(116, -8, 30, 10, -60, goldL, gold) +
              leaf(160, 6, 30, 10, 220, goldL, gold),
            `transform="translate(${x} 186) scale(${m} 1)"`,
          ),
        )
        .join("");
  s +=
    R(0, 0, W, 78, wallD) +
    R(0, 74, W, 6, gold) +
    R(0, 90, W, 2, goldL, 'opacity=".7"') +
    times(70, (i) =>
      G(
        P("M0 60C-22 60 -24 30 0 12C24 30 22 60 0 60Z", gold, 'opacity=".9"') +
          P("M0 54C-11 54 -12 36 0 26C12 36 11 54 0 54Z", C.sindoor) +
          O(30, 38, 5, goldL),
        `transform="translate(${30 + i * 60} 4)"`,
      ),
    );
  s +=
    R(0, H - 112, W, 112, wallD) +
    R(0, H - 112, W, 8, gold) +
    R(0, H - 18, W, 4, gold) +
    times(54, (i) =>
      G(
        P("M0 -30L30 0L0 30L-30 0Z", gold, 'opacity=".85"') +
          P("M0 -18L18 0L0 18L-18 0Z", wall) +
          O(0, 0, 6, goldL),
        `transform="translate(${38 + i * 78} ${H - 62})"`,
      ),
    );
  return svg(W, H, s);
}

/* ── Marigold toran (one swag) and hanging string ── */
export function toran() {
  const s = times(13, (i) => {
    const t = i / 12;
    return marigold(
      24 + t * 552,
      24 + Math.sin(Math.PI * t) * 92,
      22,
      i % 2 ? C.marigold : C.haldi,
      i % 2 ? C.kesar : C.marigold,
      C.haldi,
    );
  });
  const hang = times(13, (i) => {
    const t = i / 12,
      x = 24 + t * 552,
      y = 44 + Math.sin(Math.PI * t) * 92,
      len = i % 2 ? 44 : 64;
    return (
      leaf(x, y - 8, len, 14, 0, i % 2 ? C.green : "#5f8437", C.greenD) +
      (i % 2 ? "" : marigold(x, y + len, 11))
    );
  });
  return svg(600, 230, hang + s);
}
export function malaString() {
  let s = L("M30 0V640", C.goldD, 2);
  for (let i = 0; i < 15; i++)
    s +=
      i % 5 === 4
        ? leaf(30, 14 + i * 40, 34, 13, 24, C.green, C.greenD) +
          leaf(30, 14 + i * 40, 34, 13, -24, C.green, C.greenD) +
          O(30, 18 + i * 40, 7, C.goldL)
        : marigold(
            30,
            22 + i * 40,
            21,
            i % 2 ? C.marigold : C.kesar,
            i % 2 ? C.kesar : C.sindoor,
            C.haldi,
          );
  return svg(
    60,
    720,
    s +
      P("M30 620Q12 650 30 700Q48 650 30 620Z", C.gold) +
      O(30, 622, 9, C.goldL) +
      times(3, (i) => L(`M${22 + i * 8} 690V${712 + (i % 2) * 6}`, C.gold, 2)),
  );
}

/* ── Royal boat ── */
export function boat() {
  let s =
    P("M20 190Q60 250 200 250H420Q560 250 640 150Q600 178 560 182H90Q46 182 20 190Z", C.maroon7) +
    L("M40 200Q80 240 200 240H420Q540 240 606 176", C.gold, 3) +
    times(14, (i) => O(110 + i * 34, 206, 5, C.goldL));
  s +=
    P("M640 150Q668 128 660 96Q650 78 632 88Q646 100 640 118Q632 140 610 160Z", C.gold) +
    O(648, 98, 3, C.maroon8);
  s +=
    R(190, 92, 8, 92, C.goldD) +
    R(392, 92, 8, 92, C.goldD) +
    P(
      "M160 96Q190 40 295 20Q400 40 430 96Q410 88 396 98Q382 86 366 98Q350 86 334 98Q316 86 300 98Q282 86 266 98Q250 86 232 98Q214 86 198 98Q180 88 160 96Z",
      C.sindoor,
    ) +
    L("M160 96Q190 40 295 20Q400 40 430 96", C.gold, 3) +
    finial(295, 22, 2.2);
  s +=
    P("M204 182V112Q222 130 214 182Z", C.marigold) + P("M386 182V112Q368 130 376 182Z", C.marigold);
  s +=
    P("M262 184Q258 146 278 138Q298 146 296 184Z", C.ivory) +
    O(278, 126, 12, C.skin) +
    P("M264 124Q264 106 280 106Q296 108 292 124Q280 114 264 124Z", C.kesar) +
    P("M302 184Q298 146 316 138Q340 148 338 184Z", C.red) +
    O(316, 127, 11, C.skin) +
    P(
      "M316 112Q336 116 332 150Q344 168 338 184H326Q332 150 326 126Q320 118 306 122Q306 112 316 112Z",
      C.sindoor,
    );
  s +=
    P("M520 182Q518 146 534 140Q552 148 548 182Z", C.ivory) +
    O(534, 128, 11, C.skinD) +
    P("M522 124Q524 108 536 110Q550 114 546 126Q534 118 522 124Z", C.haldi) +
    L("M536 150L590 262", C.goldD, 5) +
    P("M584 250L606 262L600 290L582 274Z", C.goldD);
  return svg(680, 300, s);
}

/* ── Illustrated lake-city map ── */
export function lakeMap() {
  const W = 1200,
    H = 1400,
    r = rng(17);
  let s = R(0, 0, W, H, "#f4dfb4");
  s += times(140, () => {
    const x = r() * W,
      y = r() * H;
    return L(`M${n(x)} ${n(y)}q6 -8 12 0`, "#d9b676", 2);
  });
  const lake =
    "M330 520C250 600 220 760 300 860C380 960 360 1060 470 1110C600 1166 700 1060 690 950C684 860 620 820 640 720C660 620 600 500 500 480C430 466 370 480 330 520Z";
  s +=
    P(lake, "#f9eccb", 'stroke="#f9eccb" stroke-width="46" stroke-linejoin="round"') +
    P(lake, "#4fa7a3") +
    L(lake, C.tealD, 4) +
    times(30, () => {
      const x = 350 + r() * 250,
        y = 560 + r() * 460;
      return L(`M${n(x)} ${n(y)}q10 -8 20 0q10 8 20 0`, "#bfe3dc", 2.4, 'opacity=".75"');
    });
  const road = (d) =>
    L(d, "#d9a95c", 22) + L(d, "#fbf0d4", 15) + L(d, "#d9a95c", 2, 'stroke-dasharray="10 12"');
  s +=
    road("M0 260C220 240 420 330 640 320C860 310 960 220 1200 240") +
    road("M760 0C740 160 800 260 780 420C760 600 820 700 800 880C780 1060 860 1200 840 1400") +
    road("M780 620C940 600 1040 680 1200 660") +
    road("M800 960C960 980 1060 1080 1200 1080") +
    road("M0 1240C260 1200 520 1260 840 1250");
  const hill = (x, y, w, h, f) =>
    P(
      `M${x} ${y}Q${n(x + w * 0.3)} ${y - h} ${n(x + w * 0.5)} ${y - h}Q${n(x + w * 0.7)} ${y - h} ${x + w} ${y}Z`,
      f,
    ) +
    times(4, (i) =>
      L(`M${n(x + w * (0.35 + i * 0.09))} ${n(y - h * 0.7 + i * 8)}q8 14 4 30`, "#9c6b3a", 2),
    );
  s +=
    hill(60, 560, 180, 150, "#c99a56") +
    hill(90, 640, 150, 110, "#b98846") +
    hill(930, 180, 190, 110, "#c99a56") +
    hill(60, 1080, 190, 140, "#b98846") +
    hill(980, 900, 170, 120, "#c99a56");
  const tree = (x, y, k = 1) =>
    G(
      O(0, -18, 17, C.green) +
        O(-12, -8, 12, "#5f8437") +
        O(12, -8, 12, "#5f8437") +
        R(-3, 0, 6, 14, C.goldD),
      `transform="translate(${x} ${y}) scale(${k})"`,
    );
  s += [
    [250, 400],
    [150, 340],
    [560, 400],
    [920, 440],
    [1060, 500],
    [1120, 800],
    [720, 1180],
    [160, 1180],
    [560, 1200],
    [940, 780],
    [1080, 340],
    [400, 180],
    [240, 120],
    [980, 1180],
    [1100, 1170],
    [640, 160],
    [120, 780],
    [880, 100],
  ]
    .map(([x, y], i) => tree(x, y, 0.9 + (i % 3) * 0.2))
    .join("");
  s += `<rect x="16" y="16" width="${W - 32}" height="${H - 32}" fill="none" stroke="${C.sindoor}" stroke-width="10"/><rect x="34" y="34" width="${W - 68}" height="${H - 68}" fill="none" stroke="${C.gold}" stroke-width="4"/>`;
  s += G(
    O(0, 0, 66, C.khadi) +
      `<circle r="66" fill="none" stroke="${C.sindoor}" stroke-width="4"/><circle r="54" fill="none" stroke="${C.gold}" stroke-width="2"/>` +
      times(8, (i) =>
        P(
          i % 2 ? "M0 0L-7 -12L0 -38L7 -12Z" : "M0 0L-11 -16L0 -60L11 -16Z",
          i % 2 ? C.gold : C.sindoor,
          `transform="rotate(${i * 45})"`,
        ),
      ) +
      O(0, 0, 10, C.goldL),
    'transform="translate(1060 1280)"',
  );
  return svg(W, H, s);
}

/* ── Desert dunes ── */
export function dunes() {
  return svg(
    2400,
    500,
    P("M0 500V190Q300 60 620 170T1240 150T1860 150T2400 120V500Z", "#f0a35a") +
      P("M0 500V280Q380 160 800 270T1600 240T2400 250V500Z", "#e2833f") +
      L("M60 300Q400 200 760 290", "#f6bf7d", 3) +
      L("M1000 270Q1300 200 1640 262", "#f6bf7d", 3) +
      L("M1800 270Q2100 200 2380 270", "#f6bf7d", 3) +
      P("M0 500V390Q500 300 1100 380T2400 360V500Z", "#c95f2e"),
  );
}

/* ── Night skyline ── */
export function nightCity() {
  const r = rng(31),
    o = {
      col: "#2a2f7c",
      dark: "#171c57",
      light: "#4d5cae",
      inside: "#141848",
      lit: "#f8c147",
      r,
      win: 40,
      mer: 16,
    };
  let s = "";
  const B = (x, w, h, f) => (s += block(x, 620 - h, w, h + 20, { ...o, floors: f }));
  const ch = (x, y, w, h) =>
    (s += chhatri(x, y, w, h, "#2a2f7c", "#171c57", "#4553a0", "#232c72", "#141848"));
  B(0, 300, 180, 2);
  B(260, 240, 280, 3);
  B(480, 320, 220, 2);
  B(760, 220, 360, 4);
  B(960, 480, 300, 3);
  B(1420, 220, 360, 4);
  B(1620, 320, 220, 2);
  B(1900, 240, 280, 3);
  B(2100, 300, 180, 2);
  ch(380, 330, 120, 150);
  ch(640, 390, 130, 140);
  ch(870, 250, 170, 190);
  ch(1530, 250, 170, 190);
  ch(1200, 310, 200, 230);
  ch(1780, 390, 130, 140);
  ch(2020, 330, 120, 150);
  ch(120, 430, 100, 110);
  ch(2280, 430, 100, 110);
  return svg(2400, 640, s);
}

/* ── Wedding mandap ── */
export function mandap() {
  let s = "";
  s +=
    P(
      "M90 210Q220 60 500 40Q780 60 910 210L880 232Q800 190 740 236Q680 190 620 236Q560 190 500 236Q440 190 380 236Q320 190 260 236Q200 190 120 232Z",
      C.kesar,
    ) +
    L("M90 210Q220 60 500 40Q780 60 910 210", C.gold, 6) +
    times(5, (i) =>
      L(`M500 42Q${300 + i * 100} 90 ${200 + i * 150} 212`, C.maroon7, 3, 'opacity=".6"'),
    ) +
    finial(500, 44, 5);
  s += times(9, (i) =>
    marigold(130 + i * 92.5, 230 + (i % 2 ? -14 : 8), 24, i % 2 ? C.marigold : C.haldi, C.kesar),
  );
  for (const x of [130, 840]) {
    s +=
      R(x, 230, 30, 700, C.gold) +
      R(x, 230, 9, 700, C.goldL) +
      times(17, (i) =>
        marigold(
          x + 15,
          262 + i * 38,
          20,
          i % 2 ? C.marigold : C.kesar,
          i % 2 ? C.kesar : C.sindoor,
        ),
      ) +
      R(x - 22, 900, 74, 40, C.goldD);
    s += G(
      times(5, (i) =>
        P(
          "M-26 0Q-34 -40 -20 -56H20Q34 -40 26 0Z",
          i % 2 ? C.kesar : C.gold,
          `transform="translate(0 ${-i * 50}) scale(${n(1 - i * 0.13)})"`,
        ),
      ),
      `transform="translate(${x === 130 ? 60 : 940} 940)"`,
    );
  }
  s +=
    P("M165 240Q320 420 190 640Q176 480 165 240Z", C.marigold) +
    P("M835 240Q680 420 810 640Q824 480 835 240Z", C.marigold) +
    L("M165 240Q320 420 190 640", C.goldL, 4) +
    L("M835 240Q680 420 810 640", C.goldL, 4);
  s += times(5, (i) => {
    const x = 300 + i * 100,
      l = 120 + Math.abs(2 - i) * 46;
    return (
      L(`M${x} 225V${225 + l}`, C.goldL, 2.4) +
      times(Math.floor(l / 30), (j) => marigold(x, 250 + j * 30, 11)) +
      P(`M${x - 13} ${225 + l}h26l-7 -20h-12z`, C.gold) +
      O(x, 230 + l, 5, C.goldL)
    );
  });
  s += G(phereBody(), 'transform="translate(280 496) scale(1.1)"');
  s +=
    R(60, 936, 880, 24, C.maroon7) +
    R(60, 936, 880, 6, C.gold) +
    R(20, 960, 960, 30, C.maroon8) +
    R(20, 960, 960, 6, C.gold);
  return svg(1000, 1000, s);
}
