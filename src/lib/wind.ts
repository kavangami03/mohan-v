"use client";

import { gsap } from "@/lib/gsap";

/**
 * One shared "air" for every simulation: slow gusts, plus the push from scrolling and from the
 * guest's finger or mouse. Nothing here reads layout.
 */
export const air = { gust: 0, scroll: 0, px: -9999, py: -9999, pvx: 0, pvy: 0 };

let users = 0;
let lastY = 0;
let lastMove = 0;
let dirty = false;

const onScroll = () => {
  const y = window.scrollY;
  air.scroll += (y - lastY) * 0.06;
  air.scroll = Math.max(-9, Math.min(9, air.scroll));
  lastY = y;
};
const onMove = (e: PointerEvent) => {
  const now = performance.now();
  const dt = Math.max(8, now - lastMove);
  if (dt < 120) {
    air.pvx = ((e.clientX - air.px) / dt) * 16;
    air.pvy = ((e.clientY - air.py) / dt) * 16;
  }
  air.px = e.clientX;
  air.py = e.clientY;
  lastMove = now;
  dirty = true;
};
const onLeave = () => {
  air.px = air.py = -9999;
  air.pvx = air.pvy = 0;
};
const tick = (t: number) => {
  air.gust = Math.sin(t * 0.7) * 0.55 + Math.sin(t * 1.9 + 1.3) * 0.28 + Math.sin(t * 0.23) * 0.6;
  air.scroll *= 0.92;
  if (!dirty) {
    air.pvx *= 0.85;
    air.pvy *= 0.85;
  }
  dirty = false;
};

/** Call from an effect; returns the cleanup */
export function joinAir() {
  if (users++ === 0) {
    lastY = window.scrollY;
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerup", onLeave, { passive: true });
    gsap.ticker.add(tick);
  }
  return () => {
    if (--users > 0) return;
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerup", onLeave);
    gsap.ticker.remove(tick);
  };
}

/**
 * Runs `frame` only while the element is on screen. Off screen the canvas is also taken out of
 * compositing entirely (visibility: hidden), so an idle canvas costs nothing per frame.
 */
export function whileVisible(el: HTMLElement, frame: (time: number, delta: number) => void) {
  let on = false;
  el.style.visibility = "hidden";
  const io = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting === on) return;
      on = entry.isIntersecting;
      el.style.visibility = on ? "" : "hidden";
      if (on) gsap.ticker.add(frame);
      else gsap.ticker.remove(frame);
    },
    { rootMargin: "60px" },
  );
  io.observe(el);
  return () => {
    io.disconnect();
    gsap.ticker.remove(frame);
  };
}

const cache = new Map<string, Promise<HTMLImageElement>>();
export function sprite(name: string) {
  let p = cache.get(name);
  if (!p) {
    const img = new Image();
    img.src = `/art/${name}.webp`;
    p = img.decode().then(() => img);
    cache.set(name, p);
  }
  return p;
}
