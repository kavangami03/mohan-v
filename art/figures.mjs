import fs from "node:fs";
import { C, n, svg, P, R, O, E, G, L, times, pol, marigold, finial } from "./lib.mjs";

/** CC0 outlines from PhyloPic (see art/CREDITS.md); all ornament is drawn here. */
const A = JSON.parse(fs.readFileSync(new URL("./source/animals.json", import.meta.url)));
const animal = (k, fill) => G(P(A[k].d, fill), `transform="translate(0 ${A[k].h}) scale(.1 -.1)"`);

export function elephant() {
  const body = "#5b4a6e",
    line = "#3d2f50";
  let s = G(animal("elephant", body), 'transform="translate(0 300)"');
  const g = (b) => G(b, 'transform="translate(0 300)"');
  // jhool (saddle cloth)
  s += g(
    P("M470 22Q700 -8 900 14Q960 220 930 520Q700 600 440 540Q400 260 470 22Z", C.sindoor) +
      L("M460 60Q700 26 912 52", C.gold, 12) +
      L("M424 500Q700 572 936 484", C.gold, 22) +
      L("M428 466Q700 536 938 450", C.goldL, 5) +
      times(13, (i) =>
        G(
          L("M0 0V26", C.gold, 4) + P("M-9 26h18l-9 22z", C.goldL),
          `transform="translate(${n(444 + i * 40.5)} ${n(546 + Math.sin((i / 12) * Math.PI) * 22 - (i > 9 ? (i - 9) * 9 : 0))})"`,
        ),
      ),
  );
  s += g(
    G(
      O(0, 0, 118, C.maroon7) +
        `<circle r="118" fill="none" stroke="${C.gold}" stroke-width="7"/><circle r="98" fill="none" stroke="${C.goldL}" stroke-width="5" stroke-dasharray=".1 13" stroke-linecap="round"/>` +
        times(12, (i) =>
          P(
            "M0 -20C-17 -44 -14 -72 0 -88C14 -72 17 -44 0 -20Z",
            i % 2 ? C.marigold : C.teal,
            `transform="rotate(${i * 30})"`,
          ),
        ) +
        O(0, 0, 24, C.goldL) +
        O(0, 0, 12, C.sindoor),
      'transform="translate(684 290)"',
    ) +
      [
        [520, 160],
        [850, 150],
        [510, 410],
        [860, 400],
      ]
        .map(([x, y]) =>
          G(
            times(5, (i) =>
              P(
                "M0 0C-9 -14 -8 -26 0 -32C8 -26 9 -14 0 0Z",
                C.goldL,
                `transform="rotate(${i * 72})"`,
              ),
            ) + O(0, 0, 6, C.kesar),
            `transform="translate(${x} ${y})"`,
          ),
        )
        .join(""),
  );
  // ear
  s += g(
    P("M960 120Q920 240 950 360Q970 440 1030 470Q1080 420 1070 330Q1060 220 1000 140Z", "#6d5a82") +
      L("M960 120Q920 240 950 360Q970 440 1030 470Q1080 420 1070 330", line, 5) +
      G(
        times(6, (i) =>
          P("M0 0C-8 -12 -7 -22 0 -28C7 -22 8 -12 0 0Z", C.pink, `transform="rotate(${i * 60})"`),
        ) + O(0, 0, 7, C.goldL),
        'transform="translate(1010 320)"',
      ) +
      [
        [970, 220],
        [1000, 232],
        [1034, 250],
        [980, 400],
        [1016, 410],
      ]
        .map(([x, y]) => O(x, y, 7, C.goldL))
        .join(""),
  );
  // head dress + eye
  s += g(
    P("M1010 12Q1100 -30 1170 60Q1230 160 1228 300Q1190 330 1150 300Q1130 180 1010 120Z", C.kesar) +
      L("M1022 116Q1136 170 1156 296", C.goldL, 7) +
      L("M1024 22Q1098 -14 1160 66Q1216 160 1216 290", C.gold, 9) +
      times(
        4,
        (i) =>
          O([1070, 1120, 1160, 1186][i], [50, 110, 180, 250][i], 13, i % 2 ? C.teal : C.sindoor) +
          O([1070, 1120, 1160, 1186][i], [50, 110, 180, 250][i], 5, C.goldL),
      ) +
      G(
        O(0, 0, 13, C.ivory) +
          O(2, 0, 7, C.ink) +
          L("M-20 -10Q0 -24 20 -8", C.ink, 5) +
          L("M-16 10Q0 18 16 8", C.ink, 3),
        'transform="translate(1150 360)"',
      ),
  );
  // trunk paint, anklets, bell
  s += g(
    [
      [1236, 420, 22],
      [1262, 500, 18],
      [1288, 580, 15],
    ]
      .map(([x, y, r], i) =>
        G(
          times(5, (j) => O(...pol(0, 0, r, j * 72), r * 0.34, i % 2 ? C.goldL : C.pink)) +
            O(0, 0, r * 0.4, C.kesar),
          `transform="translate(${x} ${y})"`,
        ),
      )
      .join("") +
      [
        [168, 1000, 180],
        [716, 1000, 138],
        [872, 985, 138],
      ]
        .map(
          ([x, y, w]) =>
            R(x, y - 60, w, 22, C.gold) +
            R(x, y - 34, w, 8, C.goldL) +
            times(Math.floor(w / 22), (i) => O(x + 12 + i * 22, y - 18, 7, C.goldL)),
        )
        .join("") +
      L("M440 560Q300 520 250 330", C.gold, 8) +
      L("M930 480Q1000 560 1060 520", C.gold, 8) +
      L("M1010 540V530", C.gold, 5) +
      G(
        P("M-22 0Q-24 -44 0 -50Q24 -44 22 0Z", C.gold) + O(0, 8, 8, C.goldD),
        'transform="translate(1010 590)"',
      ),
  );
  // howdah and riders
  s += G(
    R(520, 250, 340, 90, C.gold) +
      P("M500 340H880L850 300H530Z", C.goldD) +
      times(8, (i) => P(`M${532 + i * 41} 336v-40q16 -26 32 0v40z`, C.sindoor)) +
      R(520, 250, 340, 10, C.goldL) +
      R(536, 130, 14, 130, C.goldD) +
      R(830, 130, 14, 130, C.goldD) +
      P(
        "M490 144Q540 30 690 18Q840 30 890 144Q866 128 840 146Q812 128 784 146Q756 128 728 146Q700 128 672 146Q644 128 616 146Q588 128 560 146Q520 128 490 144Z",
        C.sindoor,
      ) +
      L("M490 144Q540 30 690 18Q840 30 890 144", C.gold, 8) +
      finial(690, 24, 4) +
      P("M552 250V150Q596 190 570 250Z", C.marigold) +
      P("M828 250V150Q784 190 810 250Z", C.marigold) +
      P("M610 262Q606 190 646 178Q686 190 684 262Z", C.ivory) +
      O(646, 158, 22, C.skin) +
      P("M620 154Q618 122 648 120Q678 124 670 156Q648 140 620 154Z", C.kesar) +
      P("M648 120q4 -22 14 -28q-2 18 -2 28z", C.goldL) +
      L("M640 168q8 5 18 0", C.ink, 3) +
      P("M696 262Q692 194 732 180Q774 196 772 262Z", C.red) +
      O(730, 160, 20, C.skin) +
      P(
        "M730 134Q766 140 760 200Q784 240 772 262H744Q762 210 748 168Q738 148 708 152Q710 134 730 134Z",
        C.sindoor,
      ) +
      L("M708 152Q738 148 748 168Q762 210 744 262", C.goldL, 4),
  );
  return svg(1536, 1400, s);
}

export function camel() {
  let s = G(animal("camel", "#d0914f"), 'transform="translate(0 210)"');
  const g = (b) => G(b, 'transform="translate(0 210)"');
  s += g(
    P(
      "M400 190Q520 -10 640 -2Q760 20 830 180Q900 300 930 420Q760 560 420 520Q340 400 400 190Z",
      C.teal,
    ) +
      L("M372 440Q640 560 920 400", C.gold, 20) +
      L("M380 400Q640 510 900 350", C.goldL, 5) +
      L("M404 200Q520 -4 640 2Q756 26 826 186", C.gold, 10) +
      times(12, (i) =>
        G(
          L("M0 0V24", C.gold, 4) + O(0, 34, 11, i % 2 ? C.red : C.marigold),
          `transform="translate(${400 + i * 46} ${n(466 + Math.sin((i / 11) * Math.PI) * 44 - i * 3)})"`,
        ),
      ) +
      G(
        times(10, (i) =>
          P(
            "M0 -14C-13 -32 -11 -58 0 -70C11 -58 13 -32 0 -14Z",
            i % 2 ? C.marigold : C.red,
            `transform="rotate(${i * 36})"`,
          ),
        ) +
          O(0, 0, 18, C.goldL) +
          O(0, 0, 8, C.red),
        'transform="translate(640 250)"',
      ) +
      [
        [480, 310],
        [800, 290],
      ]
        .map(([x, y]) =>
          G(
            P("M0 -34L30 0L0 34L-30 0Z", C.marigold) + P("M0 -18L16 0L0 18L-16 0Z", C.red),
            `transform="translate(${x} ${y})"`,
          ),
        )
        .join(""),
  );
  s += g(
    times(6, (i) => O(1190 + i * 20, 380 - i * 4, 10, i % 2 ? C.goldL : C.red)) +
      L("M1290 96Q1350 130 1346 190", C.red, 9) +
      L("M1400 60V150", C.red, 9) +
      L("M1290 130H1410", C.gold, 8) +
      O(1300, 186, 14, C.marigold) +
      O(1300, 214, 10, C.red) +
      O(1352, 92, 8, C.ink) +
      L("M1410 120Q1200 420 800 300", C.sindoor, 6) +
      G(
        L("M0 0Q-14 -50 -34 -62M0 0Q0 -54 -6 -76M0 0Q16 -48 26 -64", C.red, 7) +
          O(-34, -62, 9, C.marigold) +
          O(-6, -76, 9, C.goldL) +
          O(26, -64, 9, C.marigold),
        'transform="translate(1316 60)"',
      ),
  );
  s += g(
    P("M560 216Q556 100 618 84Q684 100 690 216L720 330H650Z", C.ivory) +
      O(622, 54, 32, C.skinD) +
      P("M584 52Q580 2 626 0Q676 6 660 54Q626 26 584 52Z", C.red) +
      P("M584 46Q560 60 548 116Q572 100 592 62Z", C.red) +
      L("M618 68q12 7 22 -2", C.ink, 5) +
      R(560, 170, 128, 16, C.kesar) +
      L("M660 120Q710 160 752 130", C.ivory, 26) +
      O(756, 128, 14, C.skinD) +
      L("M756 260V-190", C.goldD, 10) +
      G(
        P("M0 0H220L180 50L220 100H0Z", C.kesar) +
          O(86, 50, 26, C.goldL) +
          times(12, (i) =>
            L("M0 -30V-40", C.goldL, 4, `transform="translate(86 50) rotate(${i * 30})"`),
          ),
        'transform="translate(760 -184)"',
      ),
  );
  return svg(1536, 1600, G(s, 'transform="translate(0 200)"'));
}

export function horse() {
  let s = G(
    G(
      P(A.horse.d, "#fff6ea", 'stroke="#b5785a" stroke-width="70" paint-order="stroke"'),
      `transform="translate(0 ${A.horse.h}) scale(.1 -.1)"`,
    ),
    'transform="translate(0 260)"',
  );
  const g = (b) => G(b, 'transform="translate(0 260)"');
  s += g(
    P("M560 300Q700 320 820 290Q900 400 880 620Q760 700 560 640Q500 460 560 300Z", C.sindoor) +
      L("M540 590Q720 680 880 570", C.gold, 18) +
      L("M562 320Q700 340 822 308", C.gold, 10) +
      times(8, (i) => O(556 + i * 46, 640 + Math.sin((i / 7) * Math.PI) * 26, 11, C.goldL)) +
      G(
        times(8, (i) =>
          P(
            "M0 -12C-12 -28 -10 -48 0 -58C10 -48 12 -28 0 -12Z",
            i % 2 ? C.marigold : C.teal,
            `transform="rotate(${i * 45})"`,
          ),
        ) + O(0, 0, 14, C.goldL),
        'transform="translate(706 470)"',
      ),
  );
  s += g(
    L("M900 330Q1010 420 1130 360", C.gold, 12) +
      times(7, (i) =>
        O(915 + i * 34, 372 + Math.sin((i / 6) * Math.PI) * 34, 13, i % 2 ? C.red : C.marigold),
      ) +
      L("M1168 150Q1240 170 1300 130", C.red, 10) +
      L("M1256 260Q1310 280 1366 250", C.red, 10) +
      L("M1210 150L1290 270", C.red, 8) +
      O(1268, 96, 11, C.ink) +
      L("M1250 80Q1268 68 1288 82", C.ink, 5) +
      P("M1190 10Q1160 -70 1210 -120Q1250 -70 1226 0Z", C.red) +
      P("M1204 0Q1190 -50 1212 -90Q1232 -50 1218 0Z", C.goldL) +
      P(
        "M1168 20Q1060 60 980 200Q1010 210 1000 250Q960 230 930 300Q960 320 940 340Q1040 220 1176 120Z",
        "#8a4a35",
      ) +
      L("M1290 280Q1100 460 840 330", C.sindoor, 7),
  );
  // the groom
  s +=
    P(
      "M640 570Q612 330 704 300Q800 320 800 560L860 760L812 790L720 620Q690 700 700 860L650 866Q628 700 640 570Z",
      C.ivory,
    ) +
    L("M704 310V560", C.gold, 6) +
    times(6, (i) => O(716, 340 + i * 36, 6, C.gold)) +
    L("M650 470Q720 500 796 462", C.red, 24) +
    P("M650 480L600 620L640 630L676 492Z", C.red) +
    L("M760 370Q850 420 880 460", C.ivory, 44) +
    O(884, 466, 22, C.skin) +
    R(690, 270, 36, 40, C.skin) +
    E(716, 236, 46, 54, C.skin) +
    P("M762 236l14 12l-14 6z", C.skin) +
    L("M728 262q16 8 32 -2", C.ink, 6) +
    O(744, 228, 5, C.ink) +
    L("M732 214q12 -8 22 0", C.ink, 4) +
    P("M662 220Q650 140 720 132Q796 140 772 218Q720 178 662 220Z", C.kesar) +
    L("M664 212Q714 150 776 200M672 180Q720 130 780 170", C.red, 8) +
    P("M756 160q30 -64 8 -110q-34 40 -24 112z", C.goldL) +
    O(756, 168, 12, C.gold) +
    O(756, 168, 6, C.sindoor) +
    P("M666 214Q620 260 612 380Q650 350 682 250Z", C.kesar) +
    times(5, (i) => L(`M${746 + i * 7} 200V${244 + (i % 2) * 12}`, C.goldL, 2.6)) +
    times(13, (i) =>
      O(690 + i * 4.6, 304 + Math.sin((i / 12) * Math.PI) * 80, 7, i % 2 ? C.red : C.marigold),
    );
  // royal umbrella
  s += G(
    L("M610 620L560 60", C.goldD, 10) +
      P(
        "M330 70Q420 -60 548 -66Q680 -56 752 66Q720 50 690 72Q656 50 622 74Q586 52 550 76Q514 52 478 76Q442 52 406 74Q370 52 330 70Z",
        C.sindoor,
      ) +
      L("M330 70Q420 -60 548 -66Q680 -56 752 66", C.gold, 8) +
      finial(548, -62, 4.4) +
      times(8, (i) => L(`M${344 + i * 57} 74v26`, C.goldL, 4) + O(344 + i * 57, 108, 8, C.goldL)),
    'transform="translate(-40 -20)"',
  );
  return svg(1536, 1790, G(s, 'transform="translate(0 190)"'));
}

/** Small turbaned figure */
function man(o) {
  const { coat, turban, sash, skin = C.skin, arm = "", extra = "", step = 0 } = o;
  return (
    L(`M${-18 - step} 300L${-24 - step * 1.6} 420`, C.ivory, 30) +
    L(`M${18 + step} 300L${26 + step * 1.6} 420`, C.ivory, 30) +
    P(`M${-46 - step * 1.6} 436q6 -22 34 -14l4 14z`, C.maroon7) +
    P(`M${8 + step * 1.6} 436q6 -22 34 -14q16 2 18 14z`, C.maroon7) +
    P(
      "M-44 130Q-52 100 -20 92H20Q52 100 44 130L48 210Q92 320 74 332Q0 362 -74 332Q-92 320 -48 210Z",
      coat,
    ) +
    L("M-78 322Q0 352 78 322", C.gold, 7) +
    L("M-2 96Q-8 200 -14 340", C.gold, 4) +
    R(-50, 192, 100, 22, sash) +
    P("M-30 206L-46 300L-22 304L-10 208Z", sash) +
    R(-13, 66, 26, 34, skin) +
    E(2, 42, 30, 36, skin) +
    P("M30 36l13 14l-13 6z", skin) +
    L("M8 60q11 7 22 -2q6 -2 10 -8", C.ink, 5) +
    O(20, 36, 3.6, C.ink) +
    L("M12 26q8 -6 16 0", C.ink, 3) +
    P("M-34 32Q-44 -20 4 -26Q54 -20 40 30Q4 4 -34 32Z", turban) +
    L("M-32 22Q4 -22 42 18M-30 4Q6 -28 44 4", C.goldL, 4, 'opacity=".8"') +
    P("M30 -10q16 -26 6 -44q-18 14 -16 40z", C.goldL) +
    P("M-32 28Q-58 60 -58 120Q-38 104 -22 46Z", turban) +
    arm +
    extra
  );
}
export function drummer() {
  return svg(
    300,
    540,
    G(
      man({
        coat: C.marigold,
        turban: C.red,
        sash: C.teal,
        step: 6,
        extra:
          L("M-30 110Q10 170 60 190", C.maroon7, 6) +
          G(
            P("M-62 -44Q0 -62 62 -44V44Q0 62 -62 44Z", C.sindoor) +
              E(-62, 0, 14, 45, C.khadi) +
              E(62, 0, 14, 45, C.khadi) +
              E(62, 0, 7, 20, C.maroon7) +
              times(6, (i) => L(`M${-54 + i * 20} -50L${-44 + i * 20} 50`, C.goldL, 3)),
            'transform="translate(26 226) rotate(-8)"',
          ) +
          L("M38 120Q96 150 104 190", C.marigold, 26) +
          O(104, 200, 13, C.skin) +
          L("M-40 120Q-72 170 -50 206", C.marigold, 26) +
          O(-46, 214, 12, C.skin),
      }),
      'transform="translate(140 70)"',
    ),
  );
}
export function shehnai() {
  return svg(
    330,
    540,
    G(
      man({
        coat: C.teal,
        turban: C.marigold,
        sash: C.red,
        step: 3,
        extra:
          L("M34 58L150 108", C.goldD, 11) +
          P("M140 94L196 108L176 140L136 118Z", C.gold) +
          L("M38 122Q84 146 96 96", C.teal, 24) +
          O(98, 90, 12, C.skin) +
          L("M-30 124Q30 178 70 92", C.teal, 24) +
          O(70, 80, 12, C.skin),
      }),
      'transform="translate(110 70)"',
    ),
  );
}
export function torchbearer() {
  return svg(
    300,
    640,
    G(
      man({
        coat: C.ivory,
        turban: C.kesar,
        sash: C.sindoor,
        skin: C.skinD,
        step: 8,
        extra:
          L("M96 330L96 -50", C.goldD, 10) +
          P("M74 -50H118L108 -10H84Z", C.gold) +
          P("M96 -150Q136 -100 118 -56Q96 -44 76 -56Q56 -96 96 -150Z", C.kesar) +
          P("M96 -118Q116 -86 108 -60Q96 -54 86 -60Q76 -86 96 -118Z", C.haldi) +
          L("M38 122Q70 166 92 142", C.khadi2, 26) +
          O(96, 136, 13, C.skinD) +
          L("M-42 122Q-66 180 -52 230", C.khadi2, 26) +
          O(-50, 238, 12, C.skinD),
      }),
      'transform="translate(130 170)"',
    ),
  );
}
export function dancer() {
  let s =
    P("M-30 210Q-190 420 -196 470Q0 530 196 470Q190 420 30 210Z", C.red) +
    times(11, (i) =>
      L(
        `M${n(-24 + i * 4.8)} 214Q${-110 + i * 22} 360 ${-180 + i * 36} ${n(474 + Math.sin((i / 10) * Math.PI) * 24)}`,
        C.maroon7,
        2.4,
        'opacity=".6"',
      ),
    ) +
    L("M-192 452Q0 512 192 452", C.gold, 16) +
    L("M-184 426Q0 486 184 426", C.goldL, 4) +
    times(15, (i) =>
      O(-150 + i * 21.4, 400 + Math.sin((i / 14) * Math.PI) * 34, 6, i % 2 ? C.marigold : C.goldL),
    );
  s += P("M-30 500q-20 4 -40 14h50zM30 500q20 4 40 14h-50z", C.skin);
  s += P(
    "M0 -12Q-50 -12 -50 60Q-96 130 -176 190Q-120 100 -84 110Q-60 60 -36 50L36 50Q60 80 96 140L140 20Q96 70 50 46Q46 -12 0 -12Z",
    C.marigold,
  );
  s +=
    P("M-36 116Q0 100 36 116L30 214H-30Z", C.green) +
    R(-32, 200, 64, 14, C.gold) +
    L("M30 124Q100 100 118 20", C.skin, 22) +
    L("M-30 124Q-100 150 -140 100", C.skin, 22) +
    [
      [112, 48],
      [116, 34],
      [-128, 116],
      [-118, 128],
    ]
      .map(([x, y]) => O(x, y, 13, C.goldL))
      .join("") +
    O(118, 12, 13, C.skin) +
    O(-146, 92, 13, C.skin);
  s +=
    R(-12, 78, 24, 34, C.skin) +
    E(0, 46, 34, 40, C.skin) +
    P("M-34 44Q-38 -2 0 -4Q38 -2 34 44Q20 12 0 12Q-20 12 -34 44Z", C.hair) +
    L("M-20 44q8 7 15 0M6 44q8 7 15 0", C.ink, 3) +
    O(0, 28, 4, C.red) +
    L("M-8 66q8 7 16 0", C.sindoor, 4) +
    O(0, 10, 7, C.goldL) +
    L("M-176 190Q-96 130 -50 60Q-50 -12 0 -12Q46 -12 50 46", C.goldL, 5) +
    L("M-24 116Q0 142 24 116", C.goldL, 7) +
    O(0, 134, 7, C.sindoor);
  return svg(440, 600, G(s, 'transform="translate(220 60)"'));
}

/* ── Couple portraits ── */
const eye = (x, y, f = 1) =>
  L(`M${x - 24} ${y}Q${x} ${y + 17} ${x + 24} ${y}`, C.ink, 4.5) +
  times(4, (i) =>
    L(`M${x - 15 + i * 10} ${y + 8 + (i === 1 || i === 2 ? 4 : 1)}l${(i - 1.5) * 4} 9`, C.ink, 2.6),
  ) +
  L(`M${n(x - 28 * f)} ${y - 34}Q${x} ${y - 50} ${n(x + 28 * f)} ${y - 36}`, C.hair, 6);
export function bride() {
  let s = P(
    "M300 74Q120 84 116 320Q110 470 60 600Q30 700 24 800H576Q570 700 540 600Q490 470 484 320Q480 84 300 74Z",
    C.sindoor,
  );
  s +=
    P("M150 800Q140 660 220 600Q300 560 380 600Q460 660 450 800Z", C.green) +
    P("M220 600Q300 720 380 600Q360 560 340 540H260Q240 560 220 600Z", C.skinL) +
    L("M222 604Q300 724 378 604", C.gold, 9);
  s +=
    R(262, 470, 76, 110, C.skin) +
    P("M262 510Q300 570 338 510V560Q300 590 262 560Z", C.skinL) +
    P(
      "M188 300Q184 180 300 176Q416 180 412 300Q410 400 366 462Q330 506 300 508Q270 506 234 462Q190 400 188 300Z",
      C.skinL,
    );
  s +=
    P(
      "M186 330Q172 168 300 160Q428 168 414 330Q404 250 360 214Q324 196 300 192Q276 196 240 214Q196 250 186 330Z",
      C.hair,
    ) + L("M300 162V196", C.red, 6);
  s +=
    eye(250, 332) +
    eye(350, 332) +
    L("M300 336Q288 380 290 396Q300 406 312 396", C.skinD, 4) +
    P("M270 438Q286 428 300 434Q314 428 330 438Q300 462 270 438Z", C.red) +
    L("M272 439Q300 446 328 439", C.maroon7, 2) +
    O(300, 284, 10, C.red) +
    O(300, 284, 4, C.goldL) +
    E(230, 392, 24, 14, C.red, 'opacity=".16"') +
    E(370, 392, 24, 14, C.red, 'opacity=".16"');
  s += times(
    5,
    (i) =>
      O(224 + i * 13, 282 - Math.sin((i / 4) * Math.PI) * 8, 2.6, C.ivory) +
      O(324 + i * 13, 282 - Math.sin((i / 4) * Math.PI) * 8, 2.6, C.ivory),
  );
  s +=
    L("M196 268Q240 206 300 204Q360 206 404 268", C.gold, 8) +
    times(15, (i) => {
      const t = i / 14;
      return O(200 + t * 200, 272 - Math.sin(Math.PI * t) * 58, 4.5, i % 2 ? C.ivory : C.goldL);
    }) +
    L("M300 168V206", C.gold, 5) +
    O(300, 222, 19, C.gold) +
    O(300, 222, 12, C.sindoor) +
    times(8, (i) => O(...pol(300, 222, 19, i * 45), 3.4, C.ivory)) +
    O(300, 250, 6, C.ivory);
  s +=
    `<circle cx="282" cy="412" r="23" fill="none" stroke="${C.gold}" stroke-width="4.5"/>` +
    [60, 100, 140].map((a) => O(...pol(282, 412, 23, a), 5, C.ivory)).join("") +
    O(...pol(282, 412, 23, 80), 4, C.red) +
    L("M262 420Q210 400 196 350", C.gold, 3);
  for (const x of [184, 416])
    s +=
      O(x, 378, 14, C.gold) +
      O(x, 378, 7, C.red) +
      P(`M${x - 22} 430Q${x - 22} 396 ${x} 394Q${x + 22} 396 ${x + 22} 430Z`, C.gold) +
      times(5, (i) => O(x - 18 + i * 9, 437, 5, C.ivory));
  s +=
    L("M250 524Q300 566 350 524", C.gold, 26) +
    L("M250 524Q300 566 350 524", C.sindoor, 9) +
    times(9, (i) => {
      const t = i / 8;
      return O(246 + t * 108, 542 + Math.sin(Math.PI * t) * 26, 6, i % 2 ? C.ivory : C.green);
    }) +
    L("M216 566Q300 742 384 566", C.gold, 6) +
    times(19, (i) => {
      const t = i / 18;
      return O(
        216 + t * 168,
        572 + Math.sin(Math.PI * t) * 92,
        i % 3 ? 5 : 8,
        i % 3 ? C.ivory : C.goldL,
      );
    }) +
    P("M300 648L326 680L300 716L274 680Z", C.gold) +
    O(300, 680, 13, C.sindoor);
  const front =
    "M150 800Q150 650 196 560Q160 440 172 320Q176 150 300 144Q424 150 428 320Q440 440 404 560Q450 650 450 800";
  s +=
    P(
      "M300 74Q120 84 116 320Q110 470 60 600Q30 700 24 800H150Q150 650 196 560Q160 440 172 320Q176 150 300 144Q424 150 428 320Q440 440 404 560Q450 650 450 800H576Q570 700 540 600Q490 470 484 320Q480 84 300 74Z",
      C.red,
    ) +
    L(front, C.gold, 18) +
    L(
      "M128 800Q130 650 176 560Q142 440 154 320Q160 134 300 126Q440 134 446 320Q458 440 424 560Q470 650 472 800",
      C.goldL,
      4,
    ) +
    L(front, C.sindoor, 8, 'stroke-dasharray=".1 16"');
  s += [
    [84, 640],
    [104, 530],
    [134, 430],
    [136, 300],
    [180, 160],
    [300, 100],
    [420, 160],
    [464, 300],
    [466, 430],
    [496, 530],
    [516, 640],
    [70, 740],
    [530, 740],
    [108, 700],
    [492, 700],
  ]
    .map(([x, y]) =>
      G(
        times(6, (i) => O(...pol(0, 0, 10, i * 60), 3.4, C.goldL)) + O(0, 0, 4, C.marigold),
        `transform="translate(${x} ${y})"`,
      ),
    )
    .join("");
  return svg(600, 800, s);
}
export function groom() {
  let s =
    P("M40 800Q40 660 150 610Q220 584 300 580Q380 584 450 610Q560 660 560 800Z", C.ivory) +
    P("M254 560L300 640L346 560L366 590Q330 660 300 670Q270 660 234 590Z", C.khadi2) +
    L("M300 640V800", C.gold, 5) +
    times(4, (i) => O(300, 676 + i * 36, 8, C.gold) + O(300, 676 + i * 36, 3.4, C.sindoor)) +
    L("M236 592Q262 650 300 668Q338 650 364 592", C.gold, 7);
  s += [
    [470, 700],
    [400, 740],
    [420, 660],
    [510, 760],
    [190, 740],
  ]
    .map(([x, y]) =>
      G(
        P("M0 14C-12 14 -14 0 0 -18C14 0 12 14 0 14Z", C.gold, 'opacity=".75"') +
          O(0, 4, 3, C.sindoor),
        `transform="translate(${x} ${y})"`,
      ),
    )
    .join("");
  s +=
    R(256, 470, 88, 120, C.skinD) +
    P("M256 506Q300 560 344 506V570Q300 612 256 570Z", C.skin) +
    E(184, 352, 16, 32, C.skin) +
    E(416, 352, 16, 32, C.skin) +
    P(
      "M186 310Q182 190 300 186Q418 190 414 310Q414 400 372 466Q336 512 300 514Q264 512 228 466Q186 400 186 310Z",
      C.skin,
    );
  s += P(
    "M188 290Q186 350 196 384Q206 340 208 290ZM412 290Q414 350 404 384Q394 340 392 290Z",
    C.hair,
  );
  s +=
    eye(250, 338, 1.1) +
    eye(350, 338, 1.1) +
    L("M300 338Q284 388 288 402Q300 414 314 402", C.skinD, 4.5) +
    P(
      "M300 424Q270 414 244 432Q226 444 212 430Q226 462 262 452Q288 446 300 436Q312 446 338 452Q374 462 388 430Q374 444 356 432Q330 414 300 424Z",
      C.hair,
    ) +
    P("M280 456Q300 464 320 456Q300 474 280 456Z", "#9a4436") +
    P("M295 256Q300 236 305 256Q309 288 300 298Q291 288 295 256Z", C.red) +
    L("M284 300Q300 310 316 300", C.haldi, 4);
  for (const x of [182, 418]) s += O(x, 388, 9, C.gold) + O(x, 404, 7, C.ivory);
  s += P(
    "M160 290Q120 130 220 78Q300 36 396 78Q486 130 440 290Q430 250 396 238Q348 222 300 222Q252 222 204 238Q170 250 160 290Z",
    C.kesar,
  );
  const wraps = [
    "M160 278Q250 190 438 120",
    "M150 236Q250 150 412 88",
    "M150 192Q230 110 368 66",
    "M180 264Q300 196 452 176",
    "M440 278Q430 230 452 206",
    "M170 130Q220 84 300 60",
  ];
  s +=
    wraps.map((d, i) => L(d, i % 2 ? C.red : C.marigold, i % 2 ? 12 : 9)).join("") +
    wraps.map((d) => L(d, C.maroon7, 2, 'opacity=".35" transform="translate(0 9)"')).join("") +
    L("M164 284Q206 238 300 226Q394 238 436 284", C.gold, 13) +
    L("M164 284Q206 238 300 226Q394 238 436 284", C.sindoor, 7, 'stroke-dasharray=".1 14"');
  s +=
    P("M300 110Q260 60 296 -4Q352 -40 366 4Q336 -4 328 30Q326 76 300 110Z", C.ivory) +
    L("M300 106Q286 50 316 6Q336 -16 360 -2", C.goldL, 5) +
    P("M300 100Q338 150 334 190Q300 226 266 190Q262 150 300 100Z", C.gold) +
    P("M300 124Q322 158 318 184Q300 206 282 184Q278 158 300 124Z", C.sindoor) +
    O(300, 166, 10, C.goldL) +
    times(7, (i) => O(266 + i * 11.4, 214 + Math.sin((i / 6) * Math.PI) * 8, 5, C.ivory)) +
    O(300, 108, 9, C.goldL);
  s +=
    P("M438 270Q500 330 496 480Q520 600 470 680Q450 560 452 470Q440 360 420 300Z", C.kesar) +
    L("M446 290Q486 380 474 660", C.red, 8) +
    L("M468 320Q508 440 486 640", C.marigold, 6);
  const mala = (x1, y1, x2, dep, r, cs) =>
    times(25, (i) => {
      const t = i / 24;
      return O(x1 + (x2 - x1) * t, y1 + Math.sin(Math.PI * t) * dep, r, cs[i % cs.length]);
    });
  s +=
    mala(238, 570, 362, 80, 6, [C.ivory, C.ivory, C.green]) +
    mala(222, 576, 378, 130, 7, [C.khadi2, C.gold]) +
    mala(204, 584, 396, 186, 8, [C.khadi2, C.gold, C.khadi2, C.red]);
  s +=
    P("M90 640Q60 720 60 800H130Q120 700 150 612Z", C.red) +
    L("M130 800Q120 700 150 612", C.gold, 10) +
    L("M74 740H124M80 700H126", C.goldL, 4);
  return svg(600, 860, G(s, 'transform="translate(0 60)"'));
}

/* ── Perched peacock ── */
export function peacock() {
  const feather = (x, y, rot, s) =>
    G(
      E(0, 0, 26, 36, C.green) +
        E(0, 2, 21, 30, C.gold) +
        E(0, 5, 16, 22, C.tealL) +
        E(0, 8, 11, 14, C.indigo) +
        O(0, 12, 5, C.tealDD),
      `transform="translate(${n(x)} ${n(y)}) rotate(${rot}) scale(${s})"`,
    );
  let s =
    P(
      "M420 330Q300 360 210 520Q120 690 40 1000Q70 1060 130 1040Q200 1030 240 960Q330 800 400 600Q470 450 500 400Z",
      C.green,
    ) +
    times(9, (i) =>
      L(
        `M460 370Q${330 - i * 4} ${460 + i * 22} ${60 + i * 22} ${1010 - i * 14}`,
        i % 2 ? C.greenL : C.greenD,
        3,
        'opacity=".8"',
      ),
    );
  s += [
    [70, 990, 18, 1],
    [128, 1000, 14, 1],
    [190, 968, 8, 1],
    [112, 900, 20, 0.95],
    [172, 890, 14, 0.95],
    [236, 870, 8, 0.95],
    [160, 800, 22, 0.9],
    [222, 790, 16, 0.9],
    [280, 770, 8, 0.9],
    [206, 700, 24, 0.82],
    [266, 690, 18, 0.82],
    [326, 670, 10, 0.82],
    [256, 604, 28, 0.74],
    [314, 596, 20, 0.74],
    [366, 580, 12, 0.74],
    [306, 520, 30, 0.64],
    [364, 508, 22, 0.64],
    [410, 494, 14, 0.6],
  ]
    .map(([x, y, r, k]) => feather(x, y, r, k))
    .join("");
  s +=
    P(
      "M470 330Q390 380 420 470Q470 540 560 480Q640 420 640 320Q640 240 610 190Q600 150 620 120Q600 90 566 100Q540 112 540 150Q548 220 520 270Q500 310 470 330Z",
      C.indigo,
    ) +
    P(
      "M540 150Q548 220 520 270Q500 310 470 330Q390 380 420 470Q440 400 500 360Q570 300 572 210Q574 160 566 110Q540 112 540 150Z",
      C.teal,
    ) +
    times(5, (i) =>
      times(5, (j) => L(`M${470 + j * 26 - i * 4} ${380 + i * 20}q10 14 22 2`, C.tealL, 2.6)),
    );
  s +=
    P("M430 400Q360 440 340 520Q430 520 500 470Q480 420 430 400Z", C.kesar) +
    times(4, (i) =>
      L(
        `M${440 + i * 12} ${410 + i * 10}Q${390 + i * 14} 450 ${364 + i * 24} ${512 - i * 4}`,
        C.maroon7,
        3,
      ),
    );
  s +=
    P("M612 126L662 142L614 148Z", C.goldD) +
    E(582, 122, 13, 8, C.ivory) +
    O(585, 122, 5, C.ink) +
    [-30, -12, 6, 24]
      .map((a) =>
        G(
          L("M0 0V-54", C.teal, 4) + E(0, -62, 8, 10, C.gold) + E(0, -62, 4, 6, C.indigo),
          `transform="translate(572 100) rotate(${a})"`,
        ),
      )
      .join("");
  s += L("M520 490V560M560 474V556", C.goldD, 8) + L("M500 562h46M540 558h46", C.goldD, 7);
  return svg(700, 1080, s);
}
export function parrot() {
  return svg(
    200,
    260,
    P(
      "M120 40Q160 60 150 120Q140 170 90 190L40 250Q50 200 64 170Q50 120 70 80Q90 36 120 40Z",
      "#5f9a3c",
    ) +
      P("M100 90Q60 120 64 170Q110 160 130 110Z", C.green) +
      P("M146 62Q172 70 160 94Q150 88 144 84Z", C.red) +
      O(130, 64, 6, C.ivory) +
      O(131, 64, 3, C.ink) +
      L("M104 82Q124 98 148 92", C.red, 4) +
      L("M96 186V206M112 180V204", C.goldD, 4),
  );
}
