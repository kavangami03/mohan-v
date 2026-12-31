"use client";

import { useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import { useInvite } from "@/components/providers/invite";
import { Photo } from "@/components/ui";
import { startMotion } from "@/lib/lazy-motion";
import { ui } from "@/content/wedding";
import type { Lang } from "@/lib/format";
import { gsap, prefersReducedMotion, ScrollTrigger, useGSAP } from "@/lib/gsap";

/** Language choice in front of a curtain of garlands. The tap parts the curtain (and may start music). */
export function Gate() {
  const { setLang, markOpened } = useInvite();
  const root = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<"choose" | "opening" | "gone">("choose");
  const lenis = useLenis();

  useEffect(() => {
    if (phase === "gone") lenis?.start();
    else lenis?.stop();
  }, [lenis, phase]);

  function finish() {
    setPhase("gone");
    startMotion();
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }

  function enter(lang: Lang, instant = false) {
    if (phase !== "choose") return;
    // the hero becomes paintable behind the curtain
    delete document.documentElement.dataset.gate;
    setLang(lang);
    window.scrollTo(0, 0);
    if (instant || prefersReducedMotion()) {
      markOpened();
      return finish();
    }
    setPhase("opening");
    window.dispatchEvent(new Event("invite:enter")); // inside the tap, so music may start
    const q = gsap.utils.selector(root);
    gsap
      .timeline({ onComplete: finish })
      .to(q(".gate-in"), { autoAlpha: 0, y: -16, duration: 0.4, ease: "power2.in" })
      .add(markOpened, 0.45)
      .to(q(".gate-half.l"), { xPercent: -101, duration: 1.5, ease: "door" }, 0.35)
      .to(q(".gate-half.r"), { xPercent: 101, duration: 1.5, ease: "door" }, 0.35);
  }

  useGSAP(
    () => {
      const param = new URLSearchParams(window.location.search).get("open");
      if (param === "en" || param === "hi") gsap.delayedCall(0, () => enter(param, true));
    },
    { scope: root },
  );

  if (phase === "gone") return null;

  return (
    <div
      ref={root}
      className="gate"
      role="dialog"
      aria-modal="true"
      aria-label={`${ui.gateChoose.hi} / ${ui.gateChoose.en}`}
      data-lenis-prevent
    >
      {["l", "r"].map((side) => (
        <div key={side} className={`gate-half ${side}`}>
          <div>
            <Photo name="curtain-garlands" sizes="(max-aspect-ratio: 4/5) 52vh, 100vw" first />
          </div>
        </div>
      ))}
      <div className="gate-in">
        <p className="gate-ganesh" lang="hi">
          {ui.ganesh.hi}
        </p>
        <p className="gate-title" lang="hi">
          {ui.shubhVivah.hi}
        </p>
        <p className="gate-ask">
          <span lang="hi">{ui.gateChoose.hi}</span>
          <span lang="en">{ui.gateChoose.en}</span>
        </p>
        <div className="gate-langs">
          <button type="button" className="btn gold" lang="hi" onClick={() => enter("hi")}>
            हिन्दी
          </button>
          <button type="button" className="btn gold" lang="en" onClick={() => enter("en")}>
            English
          </button>
        </div>
      </div>
    </div>
  );
}
