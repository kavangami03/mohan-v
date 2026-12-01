"use client";

/** Single entry point for GSAP: plugins register exactly once. */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { CustomEase } from "gsap/CustomEase";
import { useGSAP as useGSAPBase } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(
    useGSAPBase,
    ScrollTrigger,
    SplitText,
    DrawSVGPlugin,
    MotionPathPlugin,
    CustomEase,
  );
  CustomEase.create("site.out", "0.16, 1, 0.3, 1");
  CustomEase.create("site.inOut", "0.85, 0, 0.15, 1");
  CustomEase.create("door", "0.7, 0, 0.18, 1");
  gsap.defaults({ ease: "site.out", duration: 1 });
  ScrollTrigger.config({ ignoreMobileResize: true });
}

/** Animations are decoration: if one throws it is skipped and reverted, the page keeps working. */
const useGSAP: typeof useGSAPBase = (func, dependencies) => {
  const safe =
    typeof func === "function"
      ? (...args: Parameters<typeof func>) => {
          try {
            return func(...args);
          } catch (error) {
            if (process.env.NODE_ENV !== "production") console.warn("[animation skipped]", error);
            const context = args[0];
            queueMicrotask(() => context?.revert());
          }
        }
      : func;
  return useGSAPBase(safe, dependencies);
};

export const mq = {
  motion: "(prefers-reduced-motion: no-preference)",
  reduce: "(prefers-reduced-motion: reduce)",
} as const;
export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia(mq.reduce).matches;

export { gsap, ScrollTrigger, SplitText, useGSAP };
