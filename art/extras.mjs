import {
  C,
  n,
  svg,
  P,
  R,
  O,
  G,
  L,
  times,
  rng,
  archPath,
  dome,
  finial,
  marigold,
  leaf,
  lotus,
  mandala,
  merlons,
} from "./lib.mjs";

/* ── Left palace door leaf. The seam is on the right edge; the right leaf is this file mirrored. ── */
export function gateDoor() {
  const W = 1000,
    H = 1700,
    wood = "#5c1020",
    woodD = "#3d0813",
    woodL = "#7d1c2c";
  let s =
    R(0, 0, W, H, wood) + times(26, (i) => L(`M${i * 40 + 12} 0V${H}`, woodD, 1.4, 'opacity=".5"'));
  const cw = 420,
    rows = 4,
    rh = H / rows;
  for (let c = 0; c < 2; c++)
    for (let r = 0; r < rows; r++) {
      const x = W - 60 - cw * (c + 1) + (c ? -34 : 0),
        y = r * rh + 46,
        w = cw - 26,
        h = rh - 92,
        cx = x + w / 2;
      s +=
        R(x, y, w, h, woodD) +
        `<rect x="${x + 5}" y="${y + 5}" width="${w - 10}" height="${h - 10}" fill="none" stroke="${C.gold}" stroke-width="3"/>`;
      s +=
        P(archPath(cx, y + h - 22, w - 74, y + h * 0.44, y + 26, 6), woodL) +
        L(archPath(cx, y + h - 22, w - 74, y + h * 0.44, y + 26, 6, false), C.gold, 4) +
        L(
          archPath(cx, y + h - 22, w - 106, y + h * 0.46, y + 48, 6, false),
          C.goldL,
          1.6,
          'opacity=".7"',
        );
      for (const m of [-1, 1])
        s += G(
          L("M0 0C-16 -26 -50 -26 -56 2C-58 18 -40 26 -32 14", C.gold, 3) +
            O(0, 0, 9, C.gold) +
            O(0, 0, 4, C.sindoor),
          `transform="translate(${cx + m * (w / 2 - 22)} ${y + 58}) scale(${m} 1)"`,
        );
      // flowering plant (Mughal boota)
      s += G(
        L("M0 120V-60", C.gold, 4) +
          [
            [-1, 40],
            [-1, 0],
            [1, 40],
            [1, 0],
          ]
            .map(([m, yy]) =>
              G(
                L("M0 0C20 -10 44 -8 54 -34", C.gold, 3) +
                  leaf(30, -8, 36, 11, -70, C.gold, C.goldD) +
                  G(
                    times(5, (i) =>
                      P(
                        "M0 0C-8 -12 -7 -22 0 -28C7 -22 8 -12 0 0Z",
                        C.kesar,
                        `transform="rotate(${-72 + i * 36})"`,
                      ),
                    ),
                    'transform="translate(54 -34)"',
                  ),
                `transform="translate(0 ${yy}) scale(${m} 1)"`,
              ),
            )
            .join("") +
          lotus(0, -34, 120, C.kesar, C.red, C.haldi) +
          P("M-40 120H40L26 152H-26Z", C.gold),
        `transform="translate(${cx} ${y + h - 190})"`,
      );
    }
  // brass straps with studs
  for (let r = 0; r <= rows; r++) {
    const y = Math.min(H - 30, Math.max(0, r * rh - 16));
    s +=
      R(0, y, W, 32, C.goldD) +
      R(0, y, W, 5, C.goldL) +
      R(0, y + 27, W, 5, "#6e470f") +
      times(20, (i) => O(26 + i * 50, y + 16, 9, C.gold) + O(24 + i * 50, y + 13, 3.6, C.goldL));
  }
  // seam rail
  s +=
    R(W - 46, 0, 46, H, C.goldD) +
    R(W - 46, 0, 6, H, C.goldL) +
    R(W - 5, 0, 5, H, "#6e470f") +
    times(34, (i) => O(W - 24, 26 + i * 50, 8, C.goldL) + O(W - 24, 26 + i * 50, 4, C.sindoor));
  // ring handle
  s += G(
    O(0, 0, 40, C.gold) +
      O(0, 0, 30, C.goldD) +
      times(8, (i) =>
        P("M0 -8C-6 -16 -6 -22 0 -28C6 -22 6 -16 0 -8Z", C.goldL, `transform="rotate(${i * 45})"`),
      ) +
      O(0, 0, 8, C.sindoor) +
      `<circle cy="52" r="46" fill="none" stroke="${C.goldL}" stroke-width="12"/><circle cy="52" r="46" fill="none" stroke="${C.goldD}" stroke-width="3"/>`,
    `transform="translate(${W - 128} 1230)"`,
  );
  return svg(W, H, s);
}

/* ── Portrait archway for phones: anchored to the top, columns run off the bottom ── */
export function heroArchTall() {
  const W = 1000,
    H = 2700,
    cx = 500,
    w = 830,
    sp = 560,
    tp = 150,
    wall = "#7a1626",
    wallD = "#5a0f1e",
    gold = C.gold,
    goldL = C.goldL;
  let s = P(`M0 0H${W}V${H}H0Z` + archPath(cx, H, w, sp, tp, 7), wall, 'fill-rule="evenodd"');
  s +=
    L(archPath(cx, H, w + 8, sp, tp - 8, 7, false), gold, 8) +
    L(archPath(cx, H, w + 40, sp, tp - 32, 7, false), goldL, 2.4, 'opacity=".85"') +
    L(archPath(cx, H, w + 62, sp, tp - 50, 7, false), gold, 6, 'stroke-dasharray=".1 15"');
  for (const m of [-1, 1])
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
        marigold(0, 0, 32, C.kesar, C.sindoor, C.haldi) +
        marigold(62, -96, 15, C.marigold, C.kesar) +
        marigold(-78, -56, 14, C.marigold, C.kesar),
      `transform="translate(${cx + m * 390} 236) scale(${m} 1)"`,
    );
  for (const x of [34, 966]) {
    s +=
      R(x - 34, 600, 68, H, "#a02a36") +
      R(x - 34, 600, 14, H, "#b9424a") +
      R(x + 18, 600, 16, H, wallD) +
      times(3, (i) => L(`M${x - 16 + i * 12} 690V${H}`, wallD, 2.4, 'opacity=".7"')) +
      P(`M${x - 62} 590H${x + 62}L${x + 42} 624H${x - 42}Z`, gold) +
      R(x - 42, 624, 84, 12, C.goldD) +
      times(5, (i) => P(`M${x - 40 + i * 16} 636q8 34 16 0z`, gold));
    s += [1000, 1500, 2000]
      .map((y) => R(x - 34, y, 68, 14, gold) + O(x, y + 7, 20, gold) + O(x, y + 7, 11, C.sindoor))
      .join("");
  }
  s +=
    R(0, 0, W, 70, wallD) +
    R(0, 66, W, 6, gold) +
    R(0, 82, W, 2, goldL, 'opacity=".7"') +
    times(17, (i) =>
      G(
        P("M0 60C-22 60 -24 30 0 12C24 30 22 60 0 60Z", gold, 'opacity=".9"') +
          P("M0 54C-11 54 -12 36 0 26C12 36 11 54 0 54Z", C.sindoor) +
          O(30, 38, 5, goldL),
        `transform="translate(${20 + i * 60} 0)"`,
      ),
    );
  return svg(W, H, s);
}

/* ── Sandstone jharokha window frame (portrait sits behind the opening) ── */
export function jharokhaFrame() {
  const W = 900,
    H = 1380,
    cx = 450,
    col = "#f1b59b",
    dark = "#c06e58",
    light = "#fbe4d3",
    hole = archPath(cx, 1080, 560, 620, 330, 6);
  let s = P(`M110 250H790V1080H110Z` + hole, col, 'fill-rule="evenodd"');
  s +=
    L(archPath(cx, 1080, 572, 620, 322, 6, false), C.gold, 8) +
    L(archPath(cx, 1080, 604, 620, 300, 6, false), dark, 3) +
    L(archPath(cx, 1080, 626, 620, 282, 6, false), light, 6, 'stroke-dasharray=".1 14"');
  // painted spandrels
  for (const m of [-1, 1])
    s += G(
      L("M0 0C-30 -46 -84 -44 -104 -8C-118 20 -96 46 -70 34", C.sindoor, 4) +
        L("M0 0C12 -50 40 -60 60 -36", C.green, 4) +
        [
          [-104, -8, 150],
          [60, -36, -20],
          [-40, -46, 190],
        ]
          .map(([a, b, d]) => leaf(a, b, 30, 10, d, C.green, C.greenL))
          .join("") +
        marigold(0, 0, 24, C.red, C.sindoor, C.haldi) +
        marigold(-72, 10, 12),
      `transform="translate(${cx + m * 250} 352) scale(${m * 0.8} .8)"`,
    );
  // pilasters
  for (const x of [146, 754])
    s +=
      R(x - 30, 420, 60, 640, light) +
      R(x - 30, 420, 12, 640, "#ffffff", 'opacity=".5"') +
      R(x + 20, 420, 10, 640, dark, 'opacity=".5"') +
      P(`M${x - 48} 420H${x + 48}L${x + 32} 452H${x - 32}Z`, dark) +
      P(
        `M${x - 34} 1000Q${x - 50} 1034 ${x - 36} 1066H${x + 36}Q${x + 50} 1034 ${x + 34} 1000Z`,
        C.gold,
      ) +
      times(6, (i) =>
        G(
          L("M0 14V-6", C.green, 3) +
            times(5, (j) =>
              P(
                "M0 0C-6 -9 -5 -16 0 -20C5 -16 6 -9 0 0Z",
                C.red,
                `transform="translate(0 -8) rotate(${-72 + j * 36})"`,
              ),
            ) +
            leaf(0, 12, 14, 5, 130, C.green, C.green) +
            leaf(0, 12, 14, 5, -130, C.green, C.green),
          `transform="translate(${x} ${510 + i * 84})"`,
        ),
      );
  // roof
  s +=
    P("M30 270Q160 120 450 80Q740 120 870 270Q660 196 450 196Q240 196 30 270Z", C.sindoor) +
    L("M30 270Q240 196 450 196Q660 196 870 270", C.gold, 10) +
    L("M76 234Q190 130 450 100Q710 130 824 234", C.gold, 3) +
    times(13, (i) => {
      const t = i / 12,
        x = 60 + t * 780,
        y = 262 - Math.sin(Math.PI * t) * 62;
      return O(x, y + 10, 9, C.goldL);
    });
  s +=
    dome(450, 92, 150, 70, C.goldL, C.gold, { gold: C.gold }) +
    finial(210, 160, 4) +
    finial(690, 160, 4);
  // balcony
  s +=
    R(70, 1076, 760, 30, dark) +
    R(70, 1076, 760, 8, C.gold) +
    R(96, 1106, 708, 120, col) +
    times(
      9,
      (i) =>
        P(archPath(140 + i * 77.5, 1216, 54, 1166, 1124, 3), light) +
        G(
          times(6, (j) =>
            P(
              "M0 0C-6 -9 -5 -16 0 -20C5 -16 6 -9 0 0Z",
              C.sindoor,
              `transform="rotate(${j * 60})"`,
            ),
          ) + O(0, 0, 5, C.gold),
          `transform="translate(${n(140 + i * 77.5)} 1184)"`,
        ),
    ) +
    R(70, 1222, 760, 22, dark) +
    R(70, 1222, 760, 6, C.gold) +
    P("M130 1244H770L620 1330Q450 1390 280 1330Z", col) +
    L("M176 1270H724M230 1300H670", dark, 4) +
    finial(450, 1372, 3.4).replace("<path", '<path opacity="0"');
  return svg(W, H, s);
}

export function birds() {
  const b = (x, y, k) =>
    L(
      "M-26 4Q-14 -14 0 0Q14 -14 26 4",
      C.maroon7,
      4,
      `transform="translate(${x} ${y}) scale(${k})"`,
    );
  return svg(
    400,
    160,
    b(60, 90, 1) + b(140, 50, 0.8) + b(210, 90, 0.7) + b(280, 40, 0.9) + b(350, 100, 0.6),
  );
}
export function stars() {
  const r = rng(77);
  return svg(
    800,
    500,
    times(70, () => {
      const x = r() * 800,
        y = r() * 500,
        k = r();
      return k > 0.8
        ? P(
            "M0 -9L2 -2L9 0L2 2L0 9L-2 2L-9 0L-2 -2Z",
            C.goldL,
            `transform="translate(${n(x)} ${n(y)})"`,
          )
        : O(x, y, 1 + k * 1.8, C.goldL, `opacity="${(0.4 + k * 0.6).toFixed(2)}"`);
    }),
  );
}
/** Hanging lamp for night scenes */
export function lantern() {
  return svg(
    120,
    320,
    L("M60 0V90", C.gold, 4) +
      O(60, 92, 9, C.goldL) +
      P("M28 128Q60 70 92 128Z", C.gold) +
      R(24, 126, 72, 12, C.goldD) +
      P("M30 138H90L98 230H22Z", "#f8c147") +
      P("M60 160q22 26 8 56q-8 8 -16 0q-14 -30 8 -56z", C.ivory) +
      times(4, (i) => L(`M${30 + i * 20} 138L${22 + i * 25.4} 230`, C.goldD, 5)) +
      R(18, 228, 84, 14, C.gold) +
      P("M30 242H90L60 280Z", C.goldD) +
      O(60, 288, 8, C.goldL),
  );
}
export function fortWall() {
  return svg(
    1200,
    120,
    R(0, 46, 1200, 74, "#8e2733") +
      merlons(0, 46, 1200, 40, "#8e2733") +
      R(0, 50, 1200, 4, C.gold) +
      times(30, (i) => P(`M${20 + i * 40} 92v-22q5 -8 10 0v22z`, "#5a0f1e")),
  );
}
export const mandalaRed = () =>
  svg(800, 800, mandala(400, 400, 394, { sw: 2.2, k: 32, a: C.sindoor, b: C.kesar }));
/** Stretchable masks: cusped arch panel and scooped-corner ticket edge are done in CSS; this is the arch. */
export const archMask = () =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800" preserveAspectRatio="none">${P(archPath(300, 800, 596, 250, 4, 6), "#000")}</svg>`;
export const archLine = () =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6 -6 612 812" preserveAspectRatio="none">${L(archPath(300, 800, 596, 250, 4, 6), C.gold, 7)}${L(archPath(300, 778, 552, 254, 34, 6), C.goldL, 2)}</svg>`;
export const duneFront = () =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2400 200" preserveAspectRatio="none">${P("M0 200V70Q300 0 700 50T1400 44T2000 40T2400 60V200Z", "#c95f2e") + P("M0 200V130Q500 70 1100 122T2400 110V200Z", "#a8451f")}</svg>`;

/* Sprites for the garland physics */
export const beadA = () => svg(120, 120, marigold(60, 60, 54, C.marigold, C.kesar, C.haldi));
export const beadB = () => svg(120, 120, marigold(60, 60, 54, C.kesar, C.sindoor, C.haldi));
export const beadC = () => svg(120, 120, marigold(60, 60, 54, C.haldi, C.marigold, C.haldi));
export const leafBead = () => svg(60, 150, leaf(30, 4, 140, 27, 0, "#5f8437", C.greenD));
export const tassel = () =>
  svg(
    60,
    130,
    O(30, 16, 13, C.goldL) +
      P("M30 22Q8 60 30 128Q52 60 30 22Z", C.gold) +
      L("M30 34V116M22 48Q18 76 28 112M38 48Q42 76 32 112", C.goldD, 2.4),
  );

/* Lotus seen from above, one ring per file so they can bloom separately */
const lotusRing = (count, inner, outer, w, fill, edge, vein, turn) => {
  const mid = inner + (outer - inner) * 0.52;
  const d = `M0 ${-inner}C${-w * 0.7} ${-inner - 20} ${-w} ${-mid} 0 ${-outer}C${w} ${-mid} ${w * 0.7} ${-inner - 20} 0 ${-inner}Z`;
  return svg(
    800,
    800,
    G(
      times(count, (i) =>
        G(
          P(d, fill, `stroke="${edge}" stroke-width="4"`) +
            L(`M0 ${-inner - 34}V${-outer + 46}`, vein, 5),
          `transform="rotate(${turn + (360 / count) * i})"`,
        ),
      ),
      'transform="translate(400 400)"',
    ),
  );
};
export const lotusRingA = () => lotusRing(16, 120, 372, 64, "#d9657a", "#ffe0d2", "#f6b3a8", 0);
export const lotusRingB = () => lotusRing(12, 90, 300, 72, "#ec8f94", "#fff0e4", "#fbd0c0", 15);
export const lotusRingC = () => lotusRing(10, 70, 228, 66, "#f9c2ae", "#fff6ea", "#f3d98f", 0);
/* Dancing peacock: one feather (repeated by the page) and the body */
export const feather = () =>
  svg(
    120,
    500,
    P("M60 500L26 92Q60 0 94 92Z", C.green) +
      L("M60 500V60", C.greenL, 3) +
      times(9, (i) =>
        L(
          `M60 ${440 - i * 36}l${-(8 + i * 2)} -18M60 ${440 - i * 36}l${8 + i * 2} -18`,
          C.greenL,
          2.4,
        ),
      ) +
      G(
        P("M0 -64C30 -50 36 -12 0 18C-36 -12 -30 -50 0 -64Z", C.green) +
          P("M0 -54C23 -42 27 -12 0 10C-27 -12 -23 -42 0 -54Z", C.gold) +
          `<ellipse cy="-22" rx="15" ry="20" fill="${C.tealL}"/><ellipse cy="-18" rx="10.5" ry="13" fill="${C.indigo}"/><circle cy="-13" r="4.5" fill="${C.tealDD}"/>`,
        'transform="translate(60 100) scale(1.5)"',
      ),
  );
export const peacockBody = () =>
  svg(
    220,
    460,
    G(
      P(
        "M430 566Q424 470 478 400Q486 330 480 270Q478 232 504 226Q534 226 534 260Q530 330 536 400Q584 470 570 566Q500 610 430 566Z",
        C.indigo,
      ) +
        P(
          "M478 400Q486 330 480 270Q478 232 504 226Q500 320 504 400Q470 480 470 586Q444 578 430 566Q424 470 478 400Z",
          C.teal,
        ) +
        L(
          "M452 480q12 14 24 0q12 14 24 0q12 14 24 0q12 14 24 0M446 514q13 14 26 0q13 14 26 0q13 14 26 0q13 14 26 0M444 548q14 14 28 0q14 14 28 0q14 14 28 0q14 14 28 0",
          C.tealL,
          4,
        ) +
        P("M480 262L448 274L482 282Z", C.gold) +
        `<ellipse cx="498" cy="256" rx="11" ry="7" fill="${C.khadi}"/>` +
        O(495, 256, 4.4, C.ink) +
        [-34, -14, 6, 26]
          .map((a) =>
            G(
              L("M0 0V-44", C.tealL, 4) + O(0, -50, 7, C.gold),
              `transform="translate(508 230) rotate(${a})"`,
            ),
          )
          .join("") +
        L(
          "M470 590V632M470 632l-16 6M470 632l14 6M530 590V632M530 632l-14 6M530 632l16 6",
          C.gold,
          6,
        ),
      'transform="translate(-390 -180)"',
    ),
  );
