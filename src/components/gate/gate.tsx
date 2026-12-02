"use client";

import { useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import { Garland } from "@/components/fx/garland";
import { LotusBloom } from "@/components/art/lotus-bloom";
import { Mandala } from "@/components/art/mandala";
import { useInvite } from "@/components/providers/invite";
import { startMotion } from "@/lib/lazy-motion";
import { ui, wedding } from "@/content/wedding";
import { digits, type Lang } from "@/lib/format";
import { gsap, prefersReducedMotion, ScrollTrigger, useGSAP } from "@/lib/gsap";

const DIYAS = [0, 1, 2, 3, 4, 5, 6];
const PRELOAD = ["hero-palace", "hero-city", "hero-hills", "name-plate", "sun-rays", "toran"];

/** Waits for fonts and the first scene's artwork, but never longer than `max` ms */
function assetsReady(max = 5000) {
  const small = window.matchMedia("(max-width: 767px)").matches;
  const images = PRELOAD.map((n) => {
    const img = new Image();
    img.src = `/art/${n}${small ? "-sm" : ""}.webp`;
    return img.decode().catch(() => undefined);
  });
  return Promise.race([
    Promise.all([document.fonts.ready, ...images]),
    new Promise((r) => setTimeout(r, max)),
  ]);
}

/** Preloader → language choice → palace doors swing open */
export function Gate() {
  const { setLang, markOpened } = useInvite();
  const root = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<"loading" | "choose" | "opening" | "gone">("loading");
  const lenis = useLenis();

  useEffect(() => {
    if (phase === "gone") lenis?.start();
    else lenis?.stop();
  }, [lenis, phase]);

  function finish() {
    delete document.documentElement.dataset.gate;
    setPhase("gone");
    window.scrollTo(0, 0);
    markOpened();
    window.dispatchEvent(new Event("invite:open"));
    startMotion();
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }

  function enter(lang: Lang, instant = false) {
    // the hero becomes paintable behind the doors
    document.documentElement.dataset.gate = "opening";
    setLang(lang);
    if (instant || prefersReducedMotion()) return finish();
    setPhase("opening");
    window.dispatchEvent(new Event("invite:enter")); // inside the tap, so music may start
    const q = gsap.utils.selector(root);
    gsap
      .timeline({ onComplete: finish, delay: 0.12 })
      .to(q(".gate-choose"), { autoAlpha: 0, y: 24, duration: 0.45, ease: "power2.in" })
      .to(q(".gate-title"), { autoAlpha: 0, y: -30, duration: 0.45, ease: "power2.in" }, 0.05)
      // the lotus gives way: centre first, then the petal rings sweep outwards
      .to(q(".lb-core"), { scale: 0, duration: 0.5, ease: "back.in(1.8)" }, 0.15)
      .to(
        q(".lb-ring"),
        {
          scale: 1.9,
          rotation: (i) => (i % 2 ? -60 : 60),
          autoAlpha: 0,
          duration: 0.85,
          stagger: { each: 0.09, from: "end" },
          ease: "power2.in",
        },
        0.3,
      )
      .to(
        q(".gate-medal-plate, .gate-medal .mandala"),
        { scale: 1.2, autoAlpha: 0, duration: 0.55, ease: "power2.in" },
        0.75,
      )
      .to(q(".gate-seam"), { scaleX: 1, autoAlpha: 1, duration: 0.7, ease: "power2.in" }, 0.55)
      .add(() => void window.dispatchEvent(new Event("invite:burst")), 1.35)
      .to(q(".gate-door.l"), { rotationY: -108, duration: 1.9, ease: "door" }, 1.2)
      .to(q(".gate-door.r"), { rotationY: 108, duration: 1.9, ease: "door" }, 1.2)
      .to(
        q(".gate-toran"),
        { yPercent: -130, duration: 1.2, stagger: 0.06, ease: "power3.in" },
        1.25,
      )
      .to(q(".gate-lamp"), { y: 120, autoAlpha: 0, duration: 0.8, ease: "power2.in" }, 1.1)
      .to(q(".gate-seam"), { scaleX: 14, autoAlpha: 0, duration: 1.3, ease: "power2.out" }, 1.35);
  }

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const param = new URLSearchParams(window.location.search).get("open");
      if (param === "en" || param === "hi") {
        gsap.delayedCall(0, () => enter(param, true));
        return;
      }
      const diyas = q(".gate-diya");
      const count = q(".gate-count")[0];
      const rings = q(".lb-ring");
      const reduce = prefersReducedMotion();
      const bloom = reduce
        ? []
        : rings.map((r) =>
            gsap.fromTo(
              r,
              { scale: 0.1, rotation: -42 },
              { scale: 1, rotation: 0, duration: 1, ease: "power2.out", paused: true },
            ),
          );
      const setProgress = (p: number) => {
        // the inner ring opens first, the outer ring last
        bloom.forEach((tween, i) =>
          tween.progress(gsap.utils.clamp(0, 1, (p - (rings.length - 1 - i) * 0.24) / 0.5)),
        );
        diyas.forEach((d, i) => d.classList.toggle("lit", p >= (i + 1) / DIYAS.length - 0.001));
        if (count)
          count.textContent = `${Math.round(p * 100)}%  ·  ${digits(Math.round(p * 100), "hi")}%`;
      };
      if (reduce) {
        setProgress(1);
        assetsReady(1500).then(() => setPhase("choose"));
        return;
      }
      const ready = assetsReady();
      const state = { p: 0 };
      setProgress(0);
      gsap
        .timeline()
        .from(
          q(".gate-toran"),
          { yPercent: -110, duration: 1.1, stagger: 0.08, ease: "back.out(1.2)" },
          0,
        )
        .from(q(".gate-lamp"), { y: 90, autoAlpha: 0, duration: 0.9 }, 0.2)
        .from(q(".gate-medal-plate"), { scale: 0.5, duration: 1.1 }, 0)
        .from(
          q(".gate-medal .mandala"),
          { scale: 0.4, rotation: -90, autoAlpha: 0, duration: 1.7 },
          0.15,
        )
        .from(q(".lb-core"), { scale: 0, duration: 0.8, ease: "back.out(1.8)" }, 0.25)
        .to(
          state,
          { p: 0.86, duration: 2, ease: "power1.inOut", onUpdate: () => setProgress(state.p) },
          0.2,
        )
        .add(() => {
          void ready.then(() =>
            gsap.to(state, {
              p: 1,
              duration: 0.5,
              ease: "power1.out",
              onUpdate: () => setProgress(state.p),
              onComplete: () => setPhase("choose"),
            }),
          );
        });
    },
    { scope: root },
  );

  // The two language windows rise once loading is done
  useGSAP(
    () => {
      if (phase !== "choose") return;
      // the guest is reading the choice: a quiet moment to parse Three.js for the petals and cloth
      const warm = setTimeout(() => void import("three"), 600);
      const q = gsap.utils.selector(root);
      if (!prefersReducedMotion()) {
        gsap.timeline().from(q(".gate-ask"), { y: 18, autoAlpha: 0, duration: 0.6 }).from(
          q(".lang-btn"),
          {
            y: 60,
            autoAlpha: 0,
            rotationX: -50,
            transformOrigin: "50% 100%",
            duration: 0.9,
            stagger: 0.12,
            ease: "back.out(1.5)",
            clearProps: "transform,opacity,visibility",
          },
          0.1,
        );
      }
      (q(".lang-btn")[0] as HTMLElement | undefined)?.focus({ preventScroll: true });
      return () => clearTimeout(warm);
    },
    { scope: root, dependencies: [phase] },
  );

  if (phase === "gone") return null;

  return (
    <div
      ref={root}
      className="gate"
      role="dialog"
      aria-modal="true"
      aria-label={`${ui.gateChoose.en} / ${ui.gateChoose.hi}`}
      data-phase={phase}
      data-lenis-prevent
    >
      <div className="gate-stage">
        <div className="gate-door l" />
        <div className="gate-door r">
          <div className="gate-door-face" />
        </div>
      </div>
      <div className="gate-seam" />
      <div className="gate-torans gate-toran">
        <Garland swag={300} bead={17} />
      </div>

      <div className="gate-body">
        <p className="gate-title">
          <span lang="hi">{ui.gateTitle.hi}</span>
        </p>

        <div className="gate-medal" aria-hidden="true">
          <div className="gate-medal-plate" />
          <Mandala className="mandala" />
          <LotusBloom label={wedding.couple.initials.en} />
        </div>

        <div className="gate-foot">
          {phase === "loading" ? (
            <div className="gate-load" role="status">
              <div className="gate-diyas" aria-hidden="true">
                {DIYAS.map((i) => (
                  <span key={i} className="gate-diya">
                    <i />
                  </span>
                ))}
              </div>
              <p className="gate-loadtext">
                <span lang="hi">{ui.gateLoading.hi}</span>
                <span lang="en">{ui.gateLoading.en}</span>
              </p>
              <p className="gate-count" aria-hidden="true">
                0%
              </p>
            </div>
          ) : (
            <div className="gate-choose">
              <p className="gate-ask">
                <span lang="hi">{ui.gateChoose.hi}</span>
                <span lang="en">{ui.gateChoose.en}</span>
              </p>
              <div className="gate-langs">
                <button
                  type="button"
                  className="lang-btn"
                  lang="hi"
                  onClick={() => enter("hi")}
                  disabled={phase !== "choose"}
                >
                  <span className="lang-big">हिन्दी</span>
                  <span className="lang-small">निमंत्रण खोलें</span>
                </button>
                <button
                  type="button"
                  className="lang-btn"
                  lang="en"
                  onClick={() => enter("en")}
                  disabled={phase !== "choose"}
                >
                  <span className="lang-big">English</span>
                  <span className="lang-small">Open invitation</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="gate-lamp l" aria-hidden="true" />
      <div className="gate-lamp r" aria-hidden="true" />
    </div>
  );
}
