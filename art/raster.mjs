/** Renders public/art/*.svg to WebP so browsers never re-rasterise heavy vectors while they move. Runs after build.mjs. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const here = path.dirname(fileURLToPath(import.meta.url));
const src = path.join(here, "out");
const dir = path.join(here, "..", "public", "art");
fs.mkdirSync(dir, { recursive: true });
/** Stretched by CSS, or a few simple strokes: smaller and sharper as vectors */
const KEEP_SVG = new Set(["arch-mask", "arch-line", "mandala-gold", "mandala-red"]);
/** Output width in px. Everything else: twice its drawing size, capped at 1000. */
const WIDTH = {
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
  const out = await sharp(svg, {
    density: Math.min(2400, Math.max(72, (72 * width * 1.5) / meta.width)),
  })
    .resize({ width })
    .webp(pattern ? { lossless: true } : { quality: 84, alphaQuality: 90, effort: 6 })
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
