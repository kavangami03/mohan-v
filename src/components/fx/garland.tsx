"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/gsap";
import { air, sprite, joinAir, whileVisible } from "@/lib/wind";

type Node = {
  x: number;
  y: number;
  ox: number;
  oy: number;
  pin: boolean;
  r: number;
  img: number;
  leaf: number;
  la: number;
  lv: number;
};
type Rope = { nodes: Node[]; len: number; lift: number };

const BEADS = ["bead-a", "bead-b", "bead-c", "leaf-bead", "tassel"];
const GRAVITY = 0.42;

/**
 * Marigold garlands as rope simulations (Verlet): they hang by gravity, swing with the wind and the
 * scroll, and can be pushed with a finger or the mouse.
 *  mode "swag": festoons across the top   ·   mode "hang": one vertical string
 */
export function Garland({
  className = "",
  mode = "swag",
  swag = 250,
  bead = 15,
  sag = 0.36,
  min = 2,
}: {
  className?: string;
  mode?: "swag" | "hang";
  swag?: number;
  bead?: number;
  sag?: number;
  min?: number;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = prefersReducedMotion();
    const phone = window.innerWidth < 768;
    const dpr = Math.min(window.devicePixelRatio || 1, phone ? 1.5 : 2);
    let images: HTMLImageElement[] = [];
    let ropes: Rope[] = [];
    let w = 0;
    let h = 0;
    let left = 0;
    let top = 0;
    let alive = true;

    const node = (x: number, y: number, pin: boolean, i: number, r: number): Node => ({
      x,
      y,
      ox: x,
      oy: y,
      pin,
      r,
      img: i % 2 ? 0 : i % 4 ? 1 : 2,
      leaf: 0,
      la: 0,
      lv: 0,
    });

    function build() {
      w = canvas!.clientWidth;
      h = canvas!.clientHeight;
      canvas!.width = Math.round(w * dpr);
      canvas!.height = Math.round(h * dpr);
      ropes = [];
      if (mode === "hang") {
        const r = w * 0.34;
        const step = r * 1.72;
        const count = Math.max(4, Math.floor((h - r * 3.6) / step));
        ropes.push({
          nodes: Array.from({ length: count }, (_, i) =>
            node(w / 2, 2 + (i * step) / 3, i === 0, i, r),
          ),
          len: step,
          lift: 0,
        });
        return;
      }
      const n = Math.max(min, Math.round(w / swag));
      const span = w / n;
      for (let s = 0; s < n; s++) {
        const r = Math.min(bead, span / 15);
        const arc = span * (1 + sag * 0.62);
        const count = Math.max(7, Math.round(arc / (r * 1.75)));
        const nodes = Array.from({ length: count }, (_, i) => {
          const p = node(
            s * span + (span * i) / (count - 1),
            r + 2,
            i === 0 || i === count - 1,
            i,
            r,
          );
          p.leaf = i % 2 === 0 ? 1 : 0.72;
          return p;
        });
        ropes.push({ nodes, len: arc / (count - 1), lift: 0 });
      }
    }

    function step(k: number) {
      for (const rope of ropes) {
        const { nodes, len } = rope;
        for (let i = 0; i < nodes.length; i++) {
          const p = nodes[i];
          if (p.pin) continue;
          const vx = (p.x - p.ox) * 0.985;
          const vy = (p.y - p.oy) * 0.985;
          p.ox = p.x;
          p.oy = p.y;
          const wind = air.gust * 0.035 * (1 + Math.sin(p.x * 0.02 + i));
          p.x += vx + wind * k;
          p.y += vy + (GRAVITY - air.scroll * 0.055) * k;
          const dx = p.x + left - air.px;
          const dy = p.y + top - air.py;
          const d2 = dx * dx + dy * dy;
          if (d2 < 3600) {
            const f = (1 - Math.sqrt(d2) / 60) * 0.55;
            p.x += air.pvx * f * 0.5 + dx * 0.02 * f;
            p.y += air.pvy * f * 0.5;
          }
        }
        for (let it = 0; it < 9; it++)
          for (let i = 1; i < nodes.length; i++) {
            const a = nodes[i - 1];
            const b = nodes[i];
            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const d = Math.hypot(dx, dy) || 0.001;
            const diff = (d - len) / d / 2;
            const wa = a.pin ? 0 : b.pin ? 2 : 1;
            const wb = b.pin ? 0 : a.pin ? 2 : 1;
            a.x += dx * diff * wa;
            a.y += dy * diff * wa;
            b.x -= dx * diff * wb;
            b.y -= dy * diff * wb;
          }
        // leaves and tassels are little pendulums hung from each flower
        for (const p of nodes) {
          const ax = p.x - p.ox;
          p.lv += (-Math.sin(p.la) * 0.06 - ax * 0.035 + air.gust * 0.0016) * k;
          p.lv *= 0.965;
          p.la += p.lv * k;
        }
      }
    }

    function draw() {
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx!.clearRect(0, 0, w, h);
      for (const { nodes } of ropes) {
        const last = nodes.length - 1;
        // leaves first, then the flowers over them
        for (let i = 0; i <= last; i++) {
          const p = nodes[i];
          const hang = mode === "hang" && i === last;
          if (!p.leaf && !hang) continue;
          ctx!.save();
          ctx!.translate(p.x, p.y + p.r * 0.5);
          ctx!.rotate(p.la);
          const img = hang ? images[4] : images[3];
          const ih = hang ? p.r * 4.2 : p.r * 2.9 * p.leaf;
          const iw = (ih * img.naturalWidth) / img.naturalHeight;
          ctx!.drawImage(img, -iw / 2, 0, iw, ih);
          if (!hang && p.leaf === 1) {
            const r = p.r * 0.5;
            ctx!.drawImage(images[0], -r, ih - r * 0.7, r * 2, r * 2);
          }
          ctx!.restore();
        }
        for (let i = 0; i <= last; i++) {
          const p = nodes[i];
          const q = nodes[Math.min(last, i + 1)];
          ctx!.save();
          ctx!.translate(p.x, p.y);
          ctx!.rotate(Math.atan2(q.y - p.y, q.x - p.x || 1) * 0.5);
          ctx!.drawImage(images[p.img], -p.r, -p.r, p.r * 2, p.r * 2);
          ctx!.restore();
        }
      }
    }

    let stop = () => {};
    let frameNo = 0;
    const locate = () => {
      const box = canvas.getBoundingClientRect();
      left = box.left;
      top = box.top;
    };
    const frame = (_t: number, delta: number) => {
      if (document.documentElement.dataset.gate === "closed" && canvas.closest("main")) return;
      if (frameNo++ % 30 === 0 && air.px > -9000) locate();
      step(Math.min(delta / 16.7, 1.6));
      // only repaint (and re-upload the canvas) when a flower visibly moved
      let moved = 0;
      for (const r of ropes)
        for (const p of r.nodes)
          moved = Math.max(moved, Math.abs(p.x - p.ox) + Math.abs(p.y - p.oy));
      if (moved < (phone ? 0.09 : 0.04) && frameNo % 20 !== 0) return;
      if (phone && frameNo % 2) return;
      draw();
    };

    void Promise.all(BEADS.map(sprite)).then((all) => {
      if (!alive) return;
      images = all;
      build();
      locate();
      for (let i = 0; i < 260; i++) step(1); // hang at rest before the first paint
      draw();
      if (still) return;
      const release = joinAir();
      const off = whileVisible(canvas, frame);
      stop = () => {
        release();
        off();
      };
    });
    let width = window.innerWidth;
    const onResize = () => {
      if (window.innerWidth === width || !images.length) return; // ignore the phone address bar
      width = window.innerWidth;
      build();
      for (let i = 0; i < 260; i++) step(1);
      draw();
    };
    window.addEventListener("resize", onResize);
    return () => {
      alive = false;
      stop();
      window.removeEventListener("resize", onResize);
    };
  }, [mode, swag, bead, sag, min]);

  return <canvas ref={ref} className={`garland ${className}`} aria-hidden="true" />;
}
