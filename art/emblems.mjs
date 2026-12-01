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
  pol,
  marigold,
  leaf,
  lotus,
  mandala,
  finial,
  archPath,
} from "./lib.mjs";

const box = (b) => svg(400, 400, b);
const ground = (y = 356, c = C.goldD) => E(200, y, 120, 10, c, 'opacity=".25"');
const diya = (x, y, k) =>
  G(
    P("M-62 -6Q-50 40 0 42Q50 40 70 -12Q34 6 -62 -6Z", "#a5542c") +
      P("M-62 -6Q34 6 70 -12Q40 -22 0 -20Q-44 -20 -62 -6Z", "#7a3418") +
      times(6, (i) => O(-36 + i * 15, 16 + Math.sin((i / 5) * Math.PI) * 8, 3.6, C.goldL)) +
      P("M60 -14Q36 -50 62 -104Q90 -50 60 -14Z", C.kesar) +
      P("M61 -18Q48 -44 62 -78Q77 -44 61 -18Z", C.haldi) +
      P("M61 -22Q55 -38 62 -56Q69 -38 61 -22Z", C.ivory),
    `transform="translate(${x} ${y}) scale(${k})"`,
  );
const note = (x, y) =>
  G(
    E(0, 0, 13, 10, C.goldL) + L("M12 -2V-52Q30 -46 34 -24", C.goldL, 6),
    `transform="translate(${x} ${y})"`,
  );

export const emblemKalash = () =>
  box(
    ground() +
      [-64, -38, 38, 64, -14, 14]
        .map((r) => leaf(200, 146, 92, 21, 180 + r, C.green, C.greenL))
        .join("") +
      P("M128 250Q120 180 168 160H232Q280 180 272 250Q262 330 200 346Q138 330 128 250Z", C.gold) +
      P(
        "M232 160Q280 180 272 250Q262 330 200 346Q244 300 240 240Q240 190 232 160Z",
        C.goldD,
        'opacity=".5"',
      ) +
      R(158, 144, 84, 18, C.goldL) +
      R(150, 340, 100, 16, C.goldD) +
      L("M128 236Q200 262 272 236", C.sindoor, 10) +
      L("M130 254Q200 280 270 254", C.kesar, 5) +
      E(200, 104, 36, 44, "#8a4a2a") +
      P("M200 60Q168 70 164 104Q186 84 200 40Q214 84 236 104Q232 70 200 60Z", "#a9623a") +
      L("M166 108Q200 126 234 108", C.red, 8) +
      O(200, 92, 8, C.red) +
      G(
        times(8, (i) =>
          P(
            "M0 -4C-6 -12 -5 -20 0 -25C5 -20 6 -12 0 -4Z",
            C.sindoor,
            `transform="rotate(${i * 45})"`,
          ),
        ) + O(0, 0, 6, C.haldi),
        'transform="translate(200 206)"',
      ) +
      G(O(0, 0, 6, C.sindoor), 'transform="translate(200 306)"') +
      marigold(120, 340, 20) +
      marigold(282, 342, 20) +
      marigold(96, 352, 13, C.haldi, C.marigold) +
      marigold(304, 354, 13, C.haldi, C.marigold),
  );

export const emblemThali = () =>
  box(
    ground(350) +
      E(200, 262, 168, 84, C.goldD) +
      E(200, 252, 168, 82, C.gold) +
      E(200, 250, 142, 66, C.goldL) +
      E(200, 250, 134, 60, C.gold) +
      times(28, (i) => {
        const [x, y] = pol(200, 250, 155, (360 / 28) * i);
        return O(x, 250 + (y - 250) * 0.48, 5, C.sindoor);
      }) +
      leaf(92, 236, 46, 14, -60, C.green, C.greenL) +
      leaf(308, 236, 46, 14, 60, C.green, C.greenL) +
      O(120, 256, 24, C.goldD) +
      E(120, 250, 24, 13, C.red) +
      O(280, 256, 24, C.goldD) +
      E(280, 250, 24, 13, C.haldi) +
      diya(196, 240, 1.15) +
      marigold(150, 290, 18) +
      marigold(250, 290, 18) +
      marigold(200, 300, 13, C.pink, C.pinkM, C.khadi),
  );
export const emblemDiya = () => box(ground(310) + diya(192, 260, 2.1));

export const emblemMehndi = () => {
  const h = "#8a2f1c";
  const fing = (x, y, l, rot, w = 44) =>
    G(
      `<rect x="${-w / 2}" y="${-l}" width="${w}" height="${l + 30}" rx="${w / 2}" fill="${C.skinL}"/>` +
        P(
          `M${-w / 2 + 3} ${-l + 36}Q${-w / 2 + 2} ${-l + 3} 0 ${-l + 2}Q${w / 2 - 2} ${-l + 3} ${w / 2 - 3} ${-l + 36}Q0 ${-l + 24} ${-w / 2 + 3} ${-l + 36}Z`,
          h,
        ) +
        times(3, (i) =>
          L(
            `M${-w / 2 + 5} ${n(-l * 0.62 + i * 16)}Q0 ${n(-l * 0.62 + i * 16 - 10)} ${w / 2 - 5} ${n(-l * 0.62 + i * 16)}`,
            h,
            i === 1 ? 5 : 2.6,
          ),
        ) +
        times(2, (i) => O(-8 + i * 16, -l * 0.28, 3.6, h)) +
        O(0, -l * 0.28 - 10, 3.6, h),
      `transform="translate(${x} ${y}) rotate(${rot})"`,
    );
  let s =
    fing(136, 196, 104, -11) +
    fing(178, 178, 132, -4) +
    fing(222, 178, 126, 4) +
    fing(262, 196, 98, 12, 40);
  s += G(
    `<rect x="-22" y="-104" width="44" height="150" rx="22" fill="${C.skinL}"/>` +
      P("M-19 -66Q-20 -101 0 -102Q20 -101 19 -66Q0 -78 -19 -66Z", h) +
      L("M-17 -48Q0 -58 17 -48M-17 -34Q0 -44 17 -34", h, 3.4),
    'transform="translate(128 282) rotate(-44)"',
  );
  s += P(
    "M112 196Q110 170 140 164H256Q286 170 284 200Q288 280 256 316V384H148V320Q112 280 112 196Z",
    C.skinL,
  );
  s +=
    G(
      mandala(0, 0, 62, { a: h, b: h, sw: 2.2, k: 16 }) + O(0, 0, 9, h),
      'transform="translate(198 248)"',
    ) +
    [0, 1, 2]
      .map((i) =>
        L(`M152 ${336 + i * 14}Q202 ${322 + i * 14} 252 ${336 + i * 14}`, h, i === 1 ? 7 : 3),
      )
      .join("") +
    times(8, (i) => O(158 + i * 12.6, 380 - Math.sin((i / 7) * Math.PI) * 8, 3, h));
  return box(s);
};

export const emblemHaldi = () =>
  box(
    ground(350) +
      R(150, 340, 100, 14, C.goldD) +
      P("M70 220Q80 340 200 344Q320 340 330 220Z", C.gold) +
      P("M240 342Q324 320 330 220H280Q280 310 240 342Z", C.goldD, 'opacity=".5"') +
      times(9, (i) => P(`M${96 + i * 24} 306q8 -26 16 0q-8 16 -16 0z`, C.sindoor)) +
      L("M78 262Q200 290 322 262", C.sindoor, 5) +
      E(200, 220, 132, 42, C.goldL) +
      E(200, 222, 118, 34, C.haldi) +
      L("M120 222Q160 206 200 222T280 220", C.marigold, 8) +
      L("M140 236Q190 246 250 234", C.marigold, 6) +
      G(
        R(-7, -150, 14, 130, "#a5542c") +
          P("M-18 -24Q-24 18 0 44Q24 18 18 -24Z", C.ivory) +
          R(-18, -34, 36, 14, C.sindoor),
        'transform="translate(256 206) rotate(28)"',
      ) +
      marigold(110, 196, 28) +
      marigold(156, 176, 21, C.haldi, C.marigold) +
      marigold(72, 206, 17, C.haldi, C.marigold) +
      marigold(316, 340, 24) +
      marigold(350, 352, 14, C.haldi, C.marigold) +
      marigold(72, 344, 20) +
      marigold(44, 354, 12, C.haldi, C.marigold),
  );

export const emblemMayra = () =>
  box(
    ground(352) +
      P("M90 250Q130 160 200 160Q270 160 310 250Q200 290 90 250Z", C.kesar) +
      times(22, (i) => O(130 + ((i * 53) % 146), 196 + ((i * 29) % 56), 3.4, C.goldL)) +
      P("M120 250Q150 130 210 120Q160 160 170 250Z", C.red) +
      L("M120 250Q150 130 210 120", C.goldL, 4) +
      [0, 1, 2, 3]
        .map(
          (i) =>
            `<ellipse cx="${250 + i * 9}" cy="${214 + i * 2}" rx="30" ry="36" fill="none" stroke="${[C.gold, C.red, C.goldL, C.green][i]}" stroke-width="7"/>`,
        )
        .join("") +
      E(152, 196, 28, 34, "#8a4a2a") +
      P("M152 162Q126 170 124 196Q142 180 152 146Q162 180 180 196Q178 170 152 162Z", "#a9623a") +
      L("M126 200Q152 214 178 200", C.red, 6) +
      P("M52 262Q200 310 348 262L328 340Q200 372 72 340Z", C.sindoor) +
      L("M52 264Q200 312 348 264", C.gold, 10) +
      L("M68 330Q200 360 332 330", C.goldL, 4) +
      times(7, (i) =>
        P(
          `M${92 + i * 32} ${n(312 + Math.sin((i / 6) * Math.PI) * 16)}q9 -24 18 0q-9 16 -18 0z`,
          C.gold,
        ),
      ) +
      marigold(206, 262, 22) +
      marigold(248, 264, 16, C.haldi, C.marigold) +
      marigold(168, 264, 16, C.haldi, C.marigold),
  );

export const emblemSangeet = () =>
  box(
    ground(346, C.indigoL) +
      L("M60 270Q160 400 350 190", C.marigold, 10) +
      G(
        P("M-150 -64Q0 -112 150 -64V64Q0 112 -150 64Z", C.sindoor) +
          P("M-150 -64Q0 -112 150 -64L150 -40Q0 -84 -150 -40Z", C.kesar) +
          P("M-150 64Q0 112 150 64L150 40Q0 84 -150 40Z", C.maroon7) +
          times(7, (i) =>
            L(
              `M${-140 + i * 44} ${n(-72 - Math.sin((i / 6) * Math.PI) * 20)}L${-118 + i * 40} ${n(72 + Math.sin((i / 6) * Math.PI) * 18)}L${-96 + i * 38} ${n(-74 - Math.sin((i / 6) * Math.PI) * 18)}`,
              C.goldL,
              4,
            ),
          ) +
          E(-150, 0, 26, 66, C.khadi) +
          `<ellipse cx="-150" cy="0" rx="26" ry="66" fill="none" stroke="${C.gold}" stroke-width="8"/>` +
          E(150, 0, 26, 66, C.khadi) +
          `<ellipse cx="150" cy="0" rx="26" ry="66" fill="none" stroke="${C.gold}" stroke-width="8"/>` +
          E(150, 0, 11, 30, C.ink),
        'transform="translate(200 214) rotate(-14)"',
      ) +
      G(
        R(-5, -100, 10, 140, C.goldD) + O(0, -104, 13, C.gold),
        'transform="translate(112 130) rotate(40)"',
      ) +
      G(
        R(-5, -100, 10, 140, C.goldD) + O(0, -104, 13, C.gold),
        'transform="translate(306 122) rotate(-34)"',
      ) +
      times(6, (i) =>
        G(
          O(0, 0, 10, C.goldL) + L("M-5 3H5", C.goldD, 2),
          `transform="translate(${140 + i * 24} ${n(356 + Math.sin((i / 5) * Math.PI) * 10)})"`,
        ),
      ) +
      note(54, 120) +
      note(346, 130),
  );

export const emblemBaraat = () => {
  const w = [
    "M76 262Q170 170 332 116",
    "M74 220Q170 130 300 88",
    "M92 176Q160 110 250 78",
    "M110 274Q220 200 336 178",
    "M322 266Q312 222 334 198",
  ];
  return box(
    ground(352) +
      P("M84 278Q130 226 202 220Q274 226 320 278Q200 250 84 278Z", C.maroon8) +
      P("M318 262Q378 320 360 358Q320 350 300 300Z", C.kesar) +
      L("M318 280Q352 310 350 350", C.red, 8) +
      P("M202 118Q164 74 196 20Q246 -12 262 26Q236 22 230 50Q228 90 202 118Z", C.ivory) +
      L("M202 112Q190 66 214 34Q232 16 256 26", C.goldL, 5) +
      P(
        "M80 276Q44 128 140 84Q206 48 278 84Q360 128 324 276Q310 240 272 230Q230 220 202 220Q170 220 130 230Q94 240 80 276Z",
        C.kesar,
      ) +
      w.map((d, i) => L(d, i % 2 ? C.red : C.marigold, 12)).join("") +
      w.map((d) => L(d, C.maroon7, 2, 'opacity=".35" transform="translate(0 9)"')).join("") +
      L("M82 272Q124 232 202 226Q280 232 322 272", C.gold, 15) +
      times(13, (i) => {
        const t = i / 12;
        return O(90 + t * 224, 286 - Math.sin(Math.PI * t) * 46, 5, i % 2 ? C.ivory : C.goldL);
      }) +
      P("M202 108Q240 156 236 194Q202 230 168 194Q164 156 202 108Z", C.gold) +
      P("M202 132Q224 162 220 188Q202 210 184 188Q180 162 202 132Z", C.sindoor) +
      O(202, 172, 10, C.goldL) +
      P("M126 336Q202 290 278 336Z", C.sindoor) +
      R(100, 334, 204, 16, C.gold),
  );
};
export const emblemVarmala = () => {
  const ring = (cx, cy, rx, ry, a, b, from = 0, to = 18) =>
    Array.from({ length: to - from }, (_, j) => {
      const p = ((from + j) / 18) * Math.PI * 2;
      return marigold(cx + Math.cos(p) * rx, cy + Math.sin(p) * ry, 22, a, b, C.haldi);
    }).join("");
  return box(
    ring(148, 180, 84, 110, C.red, C.sindoor) +
      ring(252, 180, 84, 110, C.marigold, C.kesar) +
      ring(148, 180, 84, 110, C.red, C.sindoor, 1, 4) +
      lotus(148, 366, 110) +
      lotus(252, 366, 110),
  );
};
/** hoisted so scenes.mjs can place the same fire inside the mandap */
export function phereBody() {
  return (
    ground(364) +
    P(
      "M200 20Q280 110 262 178Q250 226 200 232Q150 226 138 178Q120 130 170 92Q168 130 186 138Q176 80 200 20Z",
      C.red,
    ) +
    P(
      "M204 74Q256 130 244 184Q234 222 200 226Q166 222 158 186Q150 150 180 124Q182 154 196 156Q190 112 204 74Z",
      C.kesar,
    ) +
    P(
      "M204 128Q232 160 226 192Q220 218 200 220Q180 218 176 194Q174 172 192 158Q196 176 202 176Q198 150 204 128Z",
      C.haldi,
    ) +
    P("M202 172Q214 188 210 204Q206 214 200 214Q192 212 190 202Q190 188 202 172Z", C.ivory) +
    L("M140 244L260 222M140 222L260 244", "#6b2f1a", 14) +
    times(
      4,
      (i) =>
        R(60 + i * 24, 326 - i * 28, 280 - i * 48, 28, i % 2 ? "#b9653a" : "#9c4a2a") +
        R(60 + i * 24, 326 - i * 28, 280 - i * 48, 5, C.goldL, 'opacity=".7"') +
        times(7 - i, (j) =>
          O(80 + i * 24 + j * ((240 - i * 48) / (6 - i)), 342 - i * 28, 4, C.haldi),
        ),
    ) +
    [
      [104, 120],
      [300, 110],
      [280, 60],
      [120, 66],
      [320, 170],
      [84, 176],
    ]
      .map(([x, y], i) => O(x, y, 4 + (i % 2) * 2, C.marigold))
      .join("")
  );
}
export const emblemPhere = () => box(phereBody());
export const emblemFeast = () =>
  box(
    ground(344) +
      E(200, 244, 176, 92, C.goldD) +
      E(200, 236, 176, 90, C.gold) +
      E(200, 236, 154, 74, C.goldL) +
      [
        [110, 214, "#b5411f"],
        [160, 184, "#f0b429"],
        [226, 182, "#6d8f3a"],
        [288, 210, "#c96a2a"],
        [292, 262, C.ivory],
      ]
        .map(
          ([x, y, c]) =>
            E(x, y + 5, 33, 19, C.goldD) + E(x, y, 33, 19, C.gold) + E(x, y - 1, 26, 14, c),
        )
        .join("") +
      [0, 1, 2]
        .map(
          (i) =>
            O(124 + i * 38, 262 + (i % 2) * 14, 25, i % 2 ? "#c9772f" : "#b9652a") +
            times(4, (j) => L(`M${112 + i * 38 + j * 7} ${250 + (i % 2) * 14}l5 22`, "#8a4a1c", 2)),
        )
        .join("") +
      marigold(62, 300, 18) +
      marigold(338, 300, 18),
  );
export const emblemReception = () => {
  let s =
    L("M200 0V70", C.gold, 6) +
    O(200, 76, 14, C.goldL) +
    P("M170 96Q200 70 230 96L220 130H180Z", C.gold);
  const tier = (y, rx, k, r) =>
    `<ellipse cx="200" cy="${y}" rx="${rx}" ry="${rx * 0.2}" fill="none" stroke="${C.gold}" stroke-width="9"/>` +
    times(k, (i) => {
      const t = i / (k - 1),
        x = 200 - rx + t * rx * 2,
        yy = y + Math.sin(Math.PI * t) * rx * 0.2;
      return (
        R(x - 5, yy - 34, 10, 26, C.ivory) +
        P(`M${n(x)} ${n(yy - 62)}q11 14 0 27q-11 -13 0 -27z`, C.haldi) +
        P(`M${n(x - 8)} ${n(yy - 8)}h16l-4 9h-8z`, C.goldL) +
        L(`M${n(x)} ${n(yy + 6)}v${r}`, C.goldL, 2) +
        P(`M${n(x)} ${n(yy + r)}l7 12l-7 14l-7 -14z`, C.tealL)
      );
    });
  s +=
    L(
      "M200 120Q110 150 50 200M200 120Q290 150 350 200M200 130Q160 190 112 282M200 130Q240 190 288 282",
      C.gold,
      5,
    ) +
    L("M200 120V330", C.gold, 7) +
    tier(200, 150, 7, 24) +
    tier(282, 88, 5, 20) +
    times(9, (i) => {
      const t = i / 8;
      return O(92 + t * 216, 150 + Math.sin(Math.PI * t) * 52, 4.4, C.ivory);
    }) +
    P("M200 326q16 22 0 50q-16 -28 0 -50z", C.goldL) +
    O(200, 322, 10, C.gold);
  return box(s);
};
export const emblemVidai = () =>
  box(
    ground(360) +
      L("M0 196Q200 168 400 196", C.goldD, 14) +
      L("M0 192Q200 164 400 192", C.gold, 5) +
      P("M96 200Q90 120 200 84Q310 120 304 200Z", C.sindoor) +
      L("M96 200Q90 120 200 84Q310 120 304 200", C.gold, 8) +
      finial(200, 88, 3) +
      R(98, 198, 204, 122, C.maroon7) +
      times(7, (i) => P(`M${98 + i * 29.2} 198q14.5 26 29 0z`, C.gold)) +
      P(archPath(200, 316, 132, 270, 222, 4), C.maroon9) +
      P("M172 316Q168 268 200 256Q232 268 228 316Z", C.red) +
      E(200, 270, 17, 20, C.skinL) +
      P("M178 290Q176 240 200 240Q224 240 222 290Q216 256 200 254Q184 256 178 290Z", C.sindoor) +
      O(200, 256, 4, C.goldL) +
      P("M134 316V232Q176 254 150 316Z", C.marigold) +
      P("M266 316V232Q224 254 250 316Z", C.marigold) +
      R(88, 316, 224, 16, C.gold) +
      [104, 284].map((x) => R(x, 332, 12, 22, C.goldD)).join("") +
      marigold(98, 206, 16) +
      marigold(302, 206, 16) +
      marigold(30, 196, 18) +
      marigold(370, 196, 18),
  );
export const lotusRow = () =>
  svg(
    600,
    120,
    [80, 190, 410, 520, 300]
      .map((x, i) => lotus(x, 112, i === 4 ? 150 : 104, i % 2 ? C.pink : "#f4c6b0"))
      .join(""),
  );
