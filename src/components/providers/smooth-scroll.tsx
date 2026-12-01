"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { useEffect, useState, type ReactNode } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/**
 * Mouse and trackpad: Lenis on GSAP's ticker (one frame loop). Touch screens keep the phone's own
 * scrolling, which already runs on the compositor: adding Lenis there only costs frames.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const [native] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: coarse), (prefers-reduced-motion: reduce)").matches,
  );
  if (native) return <>{children}</>;
  return (
    <ReactLenis root options={{ autoRaf: false, lerp: 0.09, smoothWheel: true, anchors: true }}>
      <LenisGsapBridge />
      {children}
    </ReactLenis>
  );
}

function LenisGsapBridge() {
  const lenis = useLenis();
  useEffect(() => {
    if (!lenis) return;
    const update = (time: number) => lenis.raf(time * 1000);
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);
    return () => {
      lenis.off("scroll", ScrollTrigger.update);
      gsap.ticker.remove(update);
    };
  }, [lenis]);
  return null;
}
