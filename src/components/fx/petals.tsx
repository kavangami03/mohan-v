"use client";

import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

type Petal = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  spin: number;
  flip: number;
  flipV: number;
  size: number;
  tint: number;
  life: number;
};

const COLORS = ["#f29d1b", "#e0671c", "#f8c544", "#c62f2d", "#eeb39a"];

/** Marigold and rose petals on one canvas. Ambient fall near the top and bottom of the page, a shower on "invite:burst". */
export function Petals() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || prefersReducedMotion()) return;

    const dpr = 1; // a fast soft layer: petals do not need retina pixels
    let w = 0;
    let h = 0;
    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    // pre-drawn sprites: cheaper than path fills every frame
    const sprites = COLORS.map((c) => {
      const s = document.createElement("canvas");
      s.width = s.height = 48;
      const g = s.getContext("2d")!;
      g.fillStyle = c;
      g.beginPath();
      g.moveTo(24, 3);
      g.bezierCurveTo(42, 12, 42, 34, 24, 45);
      g.bezierCurveTo(6, 34, 6, 12, 24, 3);
      g.fill();
      g.strokeStyle = "rgba(77,12,26,.28)";
      g.lineWidth = 1.5;
      g.beginPath();
      g.moveTo(24, 8);
      g.quadraticCurveTo(27, 24, 24, 40);
      g.stroke();
      return s;
    });

    const petals: Petal[] = [];
    const add = (x: number, y: number, vx: number, vy: number) =>
      petals.push({
        x,
        y,
        vx,
        vy,
        r: Math.random() * 6,
        spin: (Math.random() - 0.5) * 0.06,
        flip: Math.random() * 6,
        flipV: 0.02 + Math.random() * 0.05,
        size: 10 + Math.random() * 14,
        tint: Math.floor(Math.random() * COLORS.length),
        life: 1,
      });

    const burst = () => {
      const n = w < 768 ? 44 : 110;
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2;
        const v = 2 + Math.random() * 9;
        add(w / 2, h * 0.42, Math.cos(a) * v, Math.sin(a) * v - 2);
      }
      wake();
    };
    window.addEventListener("invite:burst", burst);
    window.addEventListener("resize", resize);

    // The frame loop only exists while petals are in the air, and never reads layout
    const ambient = w >= 768;
    let nearTop = true;
    let awake = false;
    let spawn = 0;
    const wake = () => {
      if (awake) return;
      awake = true;
      canvas.hidden = false;
      gsap.ticker.add(tick);
    };
    const sleep = () => {
      awake = false;
      canvas.hidden = true;
      gsap.ticker.remove(tick);
    };
    const onScroll = () => {
      nearTop = window.scrollY < h * 1.1;
      if (ambient && nearTop) wake();
    };
    const tick = (_t: number, delta: number) => {
      const k = Math.min(delta / 16.7, 2.5);
      spawn += k;
      if (ambient && nearTop && spawn > 18 && document.documentElement.dataset.gate === undefined) {
        spawn = 0;
        add(Math.random() * w, -20, (Math.random() - 0.5) * 0.8, 0.8 + Math.random());
      }
      ctx.clearRect(0, 0, w, h);
      if (!petals.length && !(ambient && nearTop)) return sleep();
      for (let i = petals.length - 1; i >= 0; i--) {
        const p = petals[i];
        p.vx *= 1 - 0.02 * k;
        p.vy += (1.5 - p.vy) * 0.018 * k;
        p.flip += p.flipV * k;
        p.x += (p.vx + Math.sin(p.flip) * 0.7) * k;
        p.y += p.vy * k;
        p.r += p.spin * k;
        if (p.y > h + 40 || p.x < -60 || p.x > w + 60) {
          petals.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.r);
        ctx.scale(1, 0.35 + Math.abs(Math.cos(p.flip)) * 0.65);
        ctx.drawImage(sprites[p.tint], -p.size / 2, -p.size / 2, p.size, p.size);
        ctx.restore();
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    if (ambient) wake();
    else canvas.hidden = true;
    return () => {
      window.removeEventListener("scroll", onScroll);
      gsap.ticker.remove(tick);
      window.removeEventListener("invite:burst", burst);
      window.removeEventListener("resize", resize);
    };
  }, []);
  return <canvas ref={ref} className="petals" aria-hidden="true" />;
}
