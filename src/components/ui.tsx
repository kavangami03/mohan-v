/* eslint-disable @next/next/no-img-element -- decorative SVG needs no image optimiser */
"use client";

import {
  useRef,
  type CSSProperties,
  type ElementType,
  type ReactNode,
  type RefObject,
} from "react";
import { gsap, mq, ScrollTrigger, SplitText } from "@/lib/gsap";
import sizes from "@/lib/art-sizes.json";
import { useLazyGSAP } from "@/lib/lazy-motion";

/** Decorative illustration from /public/art. SVG needs no image optimiser. */
export function Art({
  name,
  className,
  style,
  eager,
  w,
  h,
}: {
  name: string;
  className?: string;
  style?: CSSProperties;
  eager?: boolean;
  w?: number;
  h?: number;
}) {
  const pair = (sizes as Record<string, number[]>)[name];
  return (
    <img
      srcSet={pair ? `/art/${name}-sm.webp ${pair[0]}w, /art/${name}.webp ${pair[1]}w` : undefined}
      sizes={pair ? "(max-width: 767px) 100px, 2000px" : undefined}
      fetchPriority={eager ? "low" : undefined}
      src={`/art/${name}.${name.startsWith("mandala") ? "svg" : "webp"}`}
      alt=""
      aria-hidden="true"
      className={className}
      style={style}
      width={w}
      height={h}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      draggable={false}
    />
  );
}

/**
 * Shared scroll reveals for one section:
 *  [data-title] words rise one by one · [data-r] items rise in batches · [data-pop] emblems pop and settle
 *  [data-spin] slow scroll rotation · [data-drift="80"] vertical parallax in px
 */
export function useReveals(scope: RefObject<HTMLElement | null>) {
  useLazyGSAP(() => {
    const q = gsap.utils.selector(scope);
    gsap.matchMedia().add(mq.motion, () => {
      q("[data-title]").forEach((el) => {
        const split = SplitText.create(el, { type: "words", aria: "auto" });
        gsap.from(split.words, {
          yPercent: 70,
          rotation: 5,
          opacity: 0,
          duration: 1.1,
          stagger: 0.07,
          transformOrigin: "0% 100%",
          scrollTrigger: { trigger: el, start: "top 86%" },
        });
      });
      const items = q("[data-r]");
      gsap.set(items, { y: 46, opacity: 0 });
      ScrollTrigger.batch(items, {
        start: "top 90%",
        once: true,
        onEnter: (els) =>
          gsap.to(els, { y: 0, opacity: 1, duration: 1.1, stagger: 0.09, overwrite: true }),
      });
      q("[data-pop]").forEach((el) => {
        gsap.from(el, {
          scale: 0.5,
          rotation: -14,
          opacity: 0,
          duration: 1.2,
          ease: "back.out(1.7)",
          scrollTrigger: { trigger: el, start: "top 90%" },
        });
      });
      q("[data-spin]").forEach((el) => {
        gsap.to(el, {
          rotation: Number(el.dataset.spin) || 90,
          ease: "none",
          scrollTrigger: {
            trigger: el.parentElement,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });
      });
      q("[data-drift]").forEach((el) => {
        const d = Number(el.dataset.drift) || 60;
        gsap.fromTo(
          el,
          { y: d },
          {
            y: -d,
            ease: "none",
            scrollTrigger: {
              trigger: el.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          },
        );
      });
    });
  }, scope);
}

export function Section({
  id,
  className = "",
  children,
  as: Tag = "section",
}: {
  id?: string;
  className?: string;
  children: ReactNode;
  as?: ElementType;
}) {
  const ref = useRef<HTMLElement>(null);
  useReveals(ref);
  return (
    <Tag ref={ref} id={id} className={`sec ${className}`}>
      {children}
    </Tag>
  );
}

export function Heading({
  title,
  sub,
  className = "",
}: {
  title: string;
  sub?: string;
  className?: string;
}) {
  return (
    <header className={`head ${className}`}>
      <Art name="lotus-row" className="head-lotus" w={600} h={120} />
      <h2 data-title>{title}</h2>
      {sub ? <p data-r>{sub}</p> : null}
    </header>
  );
}

export const PinIcon = () => (
  <svg viewBox="0 0 24 24" className="ico" aria-hidden="true">
    <path
      d="M12 2.5C7.9 2.5 4.8 5.6 4.8 9.6c0 5 7.2 11.9 7.2 11.9s7.2-6.9 7.2-11.9c0-4-3.1-7.1-7.2-7.1Z"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    />
    <circle cx="12" cy="9.6" r="2.6" fill="currentColor" />
  </svg>
);
export const CalIcon = () => (
  <svg
    viewBox="0 0 24 24"
    className="ico"
    aria-hidden="true"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
  >
    <rect x="3.5" y="5" width="17" height="15.5" rx="3" />
    <path d="M3.5 10h17M8 2.8V6.6M16 2.8V6.6M12 13v4.6M9.7 15.3h4.6" />
  </svg>
);
