/** Renders public/art/*.svg to WebP so browsers never re-rasterise heavy vectors while they move. Runs after build.mjs. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
import os from "node:os";
import sharp from "sharp";

const here = path.dirname(fileURLToPath(import.meta.url));
const src = path.join(here, "out");
const dir = path.join(here, "..", "public", "art");
fs.mkdirSync(dir, { recursive: true });
/** Stretched by CSS, or a few simple strokes: smaller and sharper as vectors */
const KEEP_SVG = new Set(["arch-mask", "arch-line", "mandala-gold", "mandala-red"]);
/** Output width in px. Everything else: twice its drawing size, capped at 1000. */
const WIDTH = {
  "name-plate": 820,
  "lotus-ring-a": 560,
  "lotus-ring-b": 560,
  "lotus-ring-c": 560,
  feather: 110,
  "peacock-body": 300,
  ganesha: 720,
  "hero-palace": 1700,
  "hero-city": 2000,
  "hero-hills": 1800,
  "hero-baradari": 3200,
  "hero-arch-tall": 1170,
  "gate-door": 1000,
  elephant: 1100,
  camel: 1000,
  horse: 1000,
  bride: 800,
  groom: 800,
  "jharokha-frame": 900,
  "night-city": 1800,
  mandap: 1200,
  "lake-map": 1300,
  dunes: 1800,
  "dune-front": 1600,
  "sun-disc": 900,
  "sun-rays": 900,
  boat: 800,
  peacock: 640,
  toran: 900,
  "mala-string": 110,
  "lotus-row": 640,
};
/** Low-alpha copies, so sections need no full-size opacity layer */
const SOFT = { "pat-bandhani": 0.16, "pat-boota": 0.2, "pat-jali": 0.14, "pat-leheriya": 0.2 };
/** Physical material per picture: relight.py gives it volume, light and grain */
const MATERIAL = {
  "hero-palace": "stone-soft",
  "hero-city": "stone-soft",
  "hero-baradari": "stone",
  "hero-arch-tall": "stone",
  "jharokha-frame": "stone",
  "night-city": "stone",
  "hero-hills": "haze",
  dunes: "sand",
  "dune-front": "sand",
  "gate-door": "wood",
  boat: "wood",
  elephant: "figure",
  camel: "figure",
  horse: "figure",
  peacock: "figure",
  parrot: "figure",
  drummer: "figure",
  shehnai: "figure",
  dancer: "figure",
  torchbearer: "figure",
  bride: "portrait",
  groom: "portrait",
  mandap: "object",
  lantern: "brass",
  "lake-map": "paper",
  "lotus-row": "flower",
  toran: "flower",
  "mala-string": "flower",
  "bead-a": "flower",
  "bead-b": "flower",
  "bead-c": "flower",
  "leaf-bead": "flower",
  tassel: "brass",
  "name-plate": "plate",
  "lotus-ring-a": "petal",
  "lotus-ring-b": "petal",
  "lotus-ring-c": "petal",
  feather: "figure",
  "peacock-body": "figure",
  ganesha: "figure",
  "border-kairi": "brass",
  "border-lotus": "object",
  scallop: "brass",
  "corner-gold": "brass",
  "sun-disc": "paper",
};
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "relight-"));
async function relit(svg, name, width, meta, material) {
  const tile = /^(border-|scallop)/.test(name);
  const input = path.join(tmp, `${name}-in.png`);
  const output = path.join(tmp, `${name}.png`);
  await sharp(svg, { density: Math.min(2400, Math.max(72, (72 * width * 2.2) / meta.width)) })
    .resize({ width: width * 2 })
    .png()
    .toFile(input);
  const k =
    { elephant: 2.2, ganesha: 1.5, feather: 0.7, peacock: 1.6, parrot: 1 }[name] ??
    (name.startsWith("emblem-") ? 1.15 : Math.max(0.6, Math.min(2.2, width / 480)));
  execFileSync(
    "python",
    [path.join(here, "relight.py"), input, output, material, String(k), ...(tile ? ["tile"] : [])],
    { stdio: "inherit" },
  );
  return sharp(output);
}
let total = 0;
for (const file of fs.readdirSync(src).filter((f) => f.endsWith(".svg"))) {
  const name = file.slice(0, -4);
  if (KEEP_SVG.has(name)) {
    fs.copyFileSync(path.join(src, file), path.join(dir, file));
    continue;
  }
  const svg = fs.readFileSync(path.join(src, file));
  const meta = await sharp(svg).metadata();
  const pattern = /^(pat-|border-|scallop)/.test(name);
  const emblem = name.startsWith("emblem-");
  const width = WIDTH[name] ?? (emblem ? 420 : Math.min(1000, meta.width * 2));
  const material = MATERIAL[name] ?? (emblem ? "object" : null);
  const picture = material
    ? await relit(svg, name, width, meta, material)
    : sharp(svg, { density: Math.min(2400, Math.max(72, (72 * width * 1.5) / meta.width)) }).resize(
        { width },
      );
  const out = await picture
    .webp(
      pattern && !material
        ? { lossless: true }
        : { quality: material ? 74 : 84, alphaQuality: 84, effort: 6 },
    )
    .toBuffer();
  fs.writeFileSync(path.join(dir, `${name}.webp`), out);
  // phones decode a lighter copy
  if (width >= 600 && !pattern) {
    const sm = await sharp(out)
      .resize({ width: Math.round(width * 0.6) })
      .webp({ quality: 80, alphaQuality: 88, effort: 6 })
      .toBuffer();
    fs.writeFileSync(path.join(dir, `${name}-sm.webp`), sm);
  }
  if (SOFT[name]) {
    const soft = Buffer.from(
      String(svg)
        .replace(/(<svg[^>]*>)/, `$1<g opacity="${SOFT[name]}">`)
        .replace("</svg>", "</g></svg>"),
    );
    fs.writeFileSync(
      path.join(dir, `${name}-soft.webp`),
      await sharp(soft, { density: 216 }).resize({ width }).webp({ lossless: true }).toBuffer(),
    );
  }
  total += out.length;
  console.log(name.padEnd(18), String(width).padStart(5), (out.length / 1024).toFixed(1) + " KB");
}
/** Generated list: which pictures have a light phone copy, and at what width */
const small = fs.readdirSync(dir).filter((f) => f.endsWith("-sm.webp"));
const table = {};
for (const f of small) {
  const base = f.replace("-sm.webp", "");
  table[base] = [
    (await sharp(path.join(dir, f)).metadata()).width,
    (await sharp(path.join(dir, `${base}.webp`)).metadata()).width,
  ];
}
fs.writeFileSync(
  path.join(here, "..", "src", "lib", "art-sizes.json"),
  JSON.stringify(table, null, 2) + String.fromCharCode(10),
);
console.log("webp total", (total / 1024).toFixed(0), "KB");
