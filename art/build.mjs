/** Regenerates every illustration: `npm run art` writes public/art/*.svg */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as scenes from "./scenes.mjs";
import * as figures from "./figures.mjs";
import * as emblems from "./emblems.mjs";
import * as patterns from "./patterns.mjs";
import * as extras from "./extras.mjs";
import * as deity from "./ganesha.mjs";

const out = path.join(path.dirname(fileURLToPath(import.meta.url)), "out");
fs.mkdirSync(out, { recursive: true });
let total = 0;
for (const set of [scenes, figures, emblems, patterns, extras, deity]) {
  for (const [key, draw] of Object.entries(set)) {
    if (key === "phereBody") continue; // shared fragment, not a file
    const markup = draw();
    const name = key.replace(/[A-Z]/g, (m) => "-" + m.toLowerCase());
    fs.writeFileSync(path.join(out, `${name}.svg`), markup);
    total += markup.length;
  }
}
console.log("art total", (total / 1024).toFixed(0), "KB");
