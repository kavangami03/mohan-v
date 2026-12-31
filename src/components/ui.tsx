"use client";

import Image from "next/image";
import { useRef, type ReactNode, type RefObject } from "react";
import { gsap, mq, ScrollTrigger, SplitText } from "@/lib/gsap";
import { useLazyGSAP } from "@/lib/lazy-motion";

/** Photo that fills its (positioned, clipped) parent. Sources and licences: docs/image-licenses.md */
export function Photo({
  name,
  alt = "",
  sizes,
  className = "",
  eager = false,
  first = false,
}: {
  name: string;
  alt?: string;
  /** vw or vh only: the preload scanner misreads svh and downloads the photo twice */
  sizes: string;
  className?: string;
  /** on screen (or just behind the curtain) at load */
  eager?: boolean;
  /** the largest thing in the first paint: exactly one photo */
  first?: boolean;
}) {
  return (
    <Image
      src={`/images/${name}.jpg`}
      alt={alt}
      fill
      sizes={sizes}
      quality={75}
      className={`photo ${className}`}
      loading={eager || first ? "eager" : "lazy"}
      decoding={first ? "sync" : "async"}
      fetchPriority={first ? "high" : eager ? "low" : undefined}
      draggable={false}
    />
  );
}

/**
 * Shared scroll reveals for one section:
 *  [data-title] words rise one by one · [data-r] items rise in batches · [data-zoom] photo settles as it passes
 */
export function useReveals(scope: RefObject<HTMLElement | null>) {
  useLazyGSAP(() => {
    const q = gsap.utils.selector(scope);
    gsap.matchMedia().add(mq.motion, () => {
      q("[data-title]").forEach((el) => {
        const split = SplitText.create(el, { type: "words", aria: "auto" });
        gsap.from(split.words, {
          yPercent: 60,
          opacity: 0,
          duration: 1,
          stagger: 0.07,
          scrollTrigger: { trigger: el, start: "top 88%" },
        });
      });
      const items = q("[data-r]");
      if (items.length) {
        gsap.set(items, { y: 28, opacity: 0 });
        ScrollTrigger.batch(items, {
          start: "top 92%",
          once: true,
          onEnter: (els) =>
            gsap.to(els, { y: 0, opacity: 1, duration: 0.9, stagger: 0.07, overwrite: true }),
        });
      }
      q("[data-zoom]").forEach((el) => {
        gsap.fromTo(
          el,
          { scale: 1.14 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: el.parentElement,
              start: "top bottom",
              end: "bottom 40%",
              scrub: true,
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
  labelledBy,
  children,
}: {
  id?: string;
  className?: string;
  labelledBy?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  useReveals(ref);
  return (
    <section ref={ref} id={id} className={`sec ${className}`} aria-labelledby={labelledBy}>
      <div className="wrap">{children}</div>
    </section>
  );
}

export const PinIcon = () => (
  <svg viewBox="0 0 24 24" className="ico" aria-hidden="true">
    <path
      d="M12 2.5C7.9 2.5 4.8 5.6 4.8 9.6c0 5 7.2 11.9 7.2 11.9s7.2-6.9 7.2-11.9c0-4-3.1-7.1-7.2-7.1Z"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    />
    <circle cx="12" cy="9.6" r="2.4" fill="currentColor" />
  </svg>
);
export const CalIcon = () => (
  <svg
    viewBox="0 0 24 24"
    className="ico"
    aria-hidden="true"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
  >
    <rect x="3.5" y="5" width="17" height="15.5" rx="3" />
    <path d="M3.5 10h17M8 2.8V6.6M16 2.8V6.6M12 13v4.6M9.7 15.3h4.6" />
  </svg>
);
export const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" className="ico" aria-hidden="true">
    <path
      d="M6.2 3.5h3l1.5 4.2-2 1.5a12 12 0 0 0 6.1 6.1l1.5-2 4.2 1.5v3a2.2 2.2 0 0 1-2.4 2.2C10.900 19.400 4.600 13.100 4 5.900A2.200 2.200 0 0 1 6.200 3.500Z"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
  </svg>
);
