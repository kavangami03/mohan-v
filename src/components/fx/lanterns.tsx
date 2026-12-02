"use client";

import { useEffect, useRef } from "react";
import { Art } from "@/components/ui";
import { prefersReducedMotion } from "@/lib/gsap";
import { air, joinAir, whileVisible } from "@/lib/wind";

/** A row of real pendulums: gravity, air drag, wind, scroll push, and a nudge from the pointer */
export function Lanterns({ count }: { count: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const box = ref.current;
    if (!box || prefersReducedMotion()) return;
    const els = Array.from(box.children) as HTMLElement[];
    const state = els.map((_, i) => ({
      a: (i % 2 ? 1 : -1) * 0.05,
      v: 0,
      g: 0.011 + (i % 3) * 0.0022,
      x: 0,
    }));
    const measure = () => els.forEach((el, i) => (state[i].x = el.offsetLeft + el.offsetWidth / 2));
    measure();
    window.addEventListener("resize", measure);
    const frame = (time: number, delta: number) => {
      const k = Math.min(delta / 16.7, 2);
      state.forEach((s, i) => {
        s.v +=
          (-s.g * Math.sin(s.a) +
            air.gust * 0.00035 * Math.sin(time * 1.1 + i) +
            air.scroll * 0.00022 * (i % 2 ? 1 : -1)) *
          k;
        if (Math.abs(air.px - s.x) < 46 && air.py > 0 && air.py < 320) s.v += air.pvx * 0.00035;
        s.v *= 1 - 0.006 * k;
        s.a += s.v * k;
        els[i].style.transform = `rotate(${(-s.a).toFixed(4)}rad)`;
      });
    };
    const release = joinAir();
    const stop = whileVisible(box, frame);
    return () => {
      stop();
      release();
      window.removeEventListener("resize", measure);
    };
  }, [count]);
  return (
    <div ref={ref} className="sg-lamps">
      {Array.from({ length: count }, (_, i) => (
        <Art key={i} name="lantern" className="sg-lamp" w={120} h={320} />
      ))}
    </div>
  );
}
