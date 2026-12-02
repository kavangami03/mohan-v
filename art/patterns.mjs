import { C, svg, P, R, O, G, L, times, pol, mandala, kairi, leaf, lotus } from "./lib.mjs";

/** Bandhani tie-dye tile */
export const patBandhani = () => {
  const dot = (x, y, r = 3.4) =>
    `<rect x="${(x - r).toFixed(1)}" y="${(y - r).toFixed(1)}" width="${r * 2}" height="${r * 2}" rx="${(r * 0.7).toFixed(1)}" fill="${C.goldL}" transform="rotate(45 ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
  let s = "";
  for (const [cx, cy] of [
    [80, 80],
    [0, 0],
    [160, 0],
    [0, 160],
    [160, 160],
  ])
    s +=
      dot(cx, cy, 5) +
      times(8, (i) => dot(...pol(cx, cy, 20, i * 45), 3)) +
      times(14, (i) => dot(...pol(cx, cy, 38, i * (360 / 14)), 2.6));
  for (const [cx, cy] of [
    [80, 0],
    [0, 80],
    [160, 80],
    [80, 160],
  ])
    s += dot(cx, cy, 4) + times(4, (i) => dot(...pol(cx, cy, 12, i * 90 + 45), 2.4));
  return svg(160, 160, s);
};
export const patJali = () =>
  svg(
    96,
    96,
    L("M48 0L96 48L48 96L0 48Z", C.gold, 2) +
      `<circle cx="48" cy="48" r="20" fill="none" stroke="${C.gold}" stroke-width="2"/>` +
      times(8, (i) => L("M48 48V28", C.gold, 1.6, `transform="rotate(${i * 45} 48 48)"`)) +
      O(48, 48, 6, C.gold) +
      [
        [0, 0],
        [96, 0],
        [0, 96],
        [96, 96],
      ]
        .map(
          ([x, y]) =>
            `<circle cx="${x}" cy="${y}" r="16" fill="none" stroke="${C.gold}" stroke-width="2"/>` +
            O(x, y, 5, C.gold),
        )
        .join(""),
  );
/** Sanganeri boota tile */
export const patBoota = () => {
  const b = (x, y) =>
    G(
      L("M0 34V-4", C.gold, 2.4) +
        [
          [-2, 24, 130],
          [2, 24, -130],
          [-2, 10, 120],
          [2, 10, -120],
        ]
          .map(([a, c, d]) => leaf(a, c, 22, 6, d, C.gold, C.gold))
          .join("") +
        times(7, (i) =>
          P(
            "M0 0C-6 -9 -5 -17 0 -21C5 -17 6 -9 0 0Z",
            C.gold,
            `transform="translate(0 -14) rotate(${(i * 51.4).toFixed(1)})"`,
          ),
        ) +
        O(0, -14, 4.4, C.goldL),
      `transform="translate(${x} ${y})"`,
    );
  return svg(140, 160, b(35, 44) + b(105, 124));
};
/** Border strips, repeat-x */
export const borderKairi = () =>
  svg(
    240,
    96,
    R(0, 0, 240, 96, C.maroon7) +
      R(0, 0, 240, 6, C.gold) +
      R(0, 90, 240, 6, C.gold) +
      R(0, 11, 240, 2, C.goldL) +
      R(0, 83, 240, 2, C.goldL) +
      kairi(62, 50, 0.72, 8, C.kesar, C.goldL, C.teal) +
      G(
        kairi(0, 0, 0.72, 8, C.teal, C.goldL, C.kesar),
        'transform="translate(178 50) scale(-1 1)"',
      ) +
      [0, 120, 240]
        .map((x) =>
          G(
            times(8, (i) =>
              P(
                "M0 0C-5 -8 -4 -15 0 -18C4 -15 5 -8 0 0Z",
                i % 2 ? C.gold : C.marigold,
                `transform="rotate(${i * 45})"`,
              ),
            ) + O(0, 0, 4, C.goldL),
            `transform="translate(${x} 48)"`,
          ),
        )
        .join(""),
  );
export const borderLotus = () =>
  svg(
    160,
    60,
    R(0, 0, 160, 60, C.khadi2) +
      R(0, 0, 160, 4, C.sindoor) +
      R(0, 56, 160, 4, C.sindoor) +
      L("M0 46Q40 4 80 46Q120 4 160 46", C.green, 3) +
      lotus(80, 48, 56, C.red, C.sindoor, C.haldi) +
      lotus(0, 48, 56, C.kesar, C.red, C.haldi) +
      lotus(160, 48, 56, C.kesar, C.red, C.haldi),
  );
/** Scalloped awning edge, repeat-x */
export const scallop = () =>
  svg(
    120,
    60,
    P("M0 0H120V14Q112 14 108 22Q100 46 60 58Q20 46 12 22Q8 14 0 14Z", C.maroon8) +
      L("M0 14Q8 14 12 22Q20 46 60 58Q100 46 108 22Q112 14 120 14", C.gold, 3) +
      L("M22 22Q30 38 60 47Q90 38 98 22", C.goldL, 1.6) +
      O(60, 24, 5, C.gold) +
      times(6, (i) => O(...pol(60, 24, 11, i * 60), 2, C.goldL)),
  );
export const patLeheriya = () =>
  svg(
    160,
    80,
    [0, 1, 2, 3, 4]
      .map((i) =>
        L(
          `M-20 ${i * 20 + 10}L20 ${i * 20 - 10}L60 ${i * 20 + 10}L100 ${i * 20 - 10}L140 ${i * 20 + 10}L180 ${i * 20 - 10}`,
          [C.marigold, C.ivory, C.kesar, C.ivory, C.marigold][i],
          6,
        ),
      )
      .join(""),
  );
export const mandalaGold = () => svg(800, 800, mandala(400, 400, 394, { sw: 2.2, k: 32 }));
/** Paper corner ornament */
export const cornerGold = () =>
  svg(
    260,
    260,
    L("M8 252V70Q8 8 70 8H252", C.gold, 4) +
      L("M22 252V78Q22 22 78 22H252", C.goldD, 1.8) +
      L(
        "M96 96C130 130 170 120 176 92C180 72 158 62 148 76M96 96C130 130 120 170 92 176C72 180 62 158 76 148M100 100C130 130 150 150 176 176",
        C.gold,
        3,
      ) +
      kairi(74, 74, 0.86, -45, C.sindoor, C.goldL, C.gold) +
      [
        [128, 124, -70],
        [124, 128, -20],
        [150, 148, -100],
        [148, 150, 10],
      ]
        .map(([x, y, d]) => leaf(x, y, 30, 9, d, C.gold, C.goldD))
        .join("") +
      O(184, 184, 6, C.gold) +
      O(212, 44, 4, C.gold) +
      O(44, 212, 4, C.gold),
  );
/** Royal sun */
export const sunRays = () =>
  svg(
    800,
    800,
    `<defs><radialGradient id="glow"><stop offset="0" stop-color="#ffe7b0" stop-opacity=".95"/><stop offset=".45" stop-color="#ffcf78" stop-opacity=".45"/><stop offset="1" stop-color="#ffc878" stop-opacity="0"/></radialGradient></defs><circle cx="400" cy="400" r="400" fill="url(#glow)"/>` +
      times(32, (i) =>
        P(
          i % 2 ? "M392 400L400 24L408 400Z" : "M384 400Q372 180 400 96Q428 180 416 400Z",
          i % 2 ? "#fadb9f" : "#f6c582",
          `transform="rotate(${i * 11.25} 400 400)"`,
        ),
      ),
  );
export const sunDisc = () =>
  svg(
    400,
    400,
    O(200, 200, 196, C.marigold) +
      O(200, 200, 180, C.haldi) +
      `<circle cx="200" cy="200" r="164" fill="none" stroke="${C.kesar}" stroke-width="4" stroke-dasharray=".1 12" stroke-linecap="round"/>` +
      mandala(200, 200, 140, { a: "#f2ab2e", b: "#f5b638", sw: 2, k: 24 }),
  );

/** Calm ivory plate for the couple's names: fine gold rim, a faint mandala only at the edge */
export const namePlate = () =>
  svg(
    600,
    600,
    `<defs><radialGradient id="ivory" cx="45%" cy="40%" r="62%"><stop offset="0" stop-color="#fffbf3"/><stop offset=".7" stop-color="#fbf0dc"/><stop offset="1" stop-color="#f1dcb6"/></radialGradient></defs>` +
      O(300, 300, 296, C.goldD) +
      O(300, 300, 290, C.gold) +
      O(300, 300, 280, C.goldL) +
      O(300, 300, 272, C.goldD) +
      O(300, 300, 268, "url(#ivory)") +
      `<circle cx="300" cy="300" r="284.5" fill="none" stroke="${C.ivory}" stroke-width="3.6" stroke-dasharray=".1 14.9" stroke-linecap="round"/>` +
      G(mandala(300, 300, 262, { a: "#d9a85a", b: "#e8c27e", sw: 1.6, k: 32 }), 'opacity=".2"') +
      O(300, 300, 214, "url(#ivory)") +
      `<circle cx="300" cy="300" r="214" fill="none" stroke="${C.gold}" stroke-width="1.6" opacity=".55"/>`,
  );
