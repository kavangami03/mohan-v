"use client";

import { useRef } from "react";
import { useInvite } from "@/components/providers/invite";
import { Art } from "@/components/ui";
import { ui, wedding } from "@/content/wedding";
import { fmtDate, fmtWeekday } from "@/lib/format";
import { gsap, mq, useGSAP } from "@/lib/gsap";
import { pauseOffscreen } from "@/lib/lazy-motion";

/** Lake palace seen through a baradari. Scrolling walks you through the arch and across the water. */
export function Hero() {
  const { t, lang, opened } = useInvite();
  const root = useRef<HTMLElement>(null);
  const { groom, bride } = wedding.couple;

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      gsap.matchMedia().add(mq.motion, () => {
        const loops = [
          gsap.to(q(".hero-rays"), { rotation: 360, duration: 90, repeat: -1, ease: "none" }),
          gsap.to(q(".hero-birds"), { x: "58vw", y: -70, duration: 26, repeat: -1, ease: "none" }),
          gsap.to(q(".hero-boat img"), {
            y: 5,
            rotation: 1.2,
            duration: 2.4,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          }),
          gsap.to(q(".hero-mala"), {
            rotation: (i) => (i % 2 ? -2.4 : 2.4),
            duration: 3.2,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            stagger: 0.35,
          }),
        ];
        pauseOffscreen(root.current!, (on) => loops.forEach((l) => l.paused(!on)));

        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: root.current,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.9,
              invalidateOnRefresh: true,
            },
          })
          .to(q(".hero-hint"), { autoAlpha: 0, duration: 0.08 }, 0)
          .to(q(".hero-front"), { scale: 2.9, duration: 0.62, ease: "power1.in" }, 0)
          .to(q(".hero-front"), { autoAlpha: 0, duration: 0.16 }, 0.46)
          .to(
            q(".hero-names"),
            { y: () => window.innerHeight * -0.16, autoAlpha: 0, duration: 0.36 },
            0.1,
          )
          .to(q(".hero-sun"), { y: () => window.innerHeight * -0.05, scale: 1.22, duration: 1 }, 0)
          .to(q(".hero-hills"), { y: () => window.innerHeight * 0.03, scale: 1.06, duration: 1 }, 0)
          .to(q(".hero-city"), { y: () => window.innerHeight * 0.02, scale: 1.16, duration: 1 }, 0)
          .to(q(".hero-palace"), { scale: 1.3, duration: 1 }, 0)
          .fromTo(
            q(".hero-boat"),
            { xPercent: -50, x: () => window.innerWidth * -0.7 },
            { x: () => window.innerWidth * 0.64, duration: 1 },
            0,
          )
          .fromTo(
            q(".hero-welcome"),
            { autoAlpha: 0, y: 60, scale: 0.9 },
            { autoAlpha: 1, y: 0, scale: 1, duration: 0.24, ease: "power2.out" },
            0.5,
          );
      });
    },
    { scope: root },
  );

  // When the doors finish opening the scene settles into place
  useGSAP(
    () => {
      if (!opened) return;
      const q = gsap.utils.selector(root);
      gsap.matchMedia().add(mq.motion, () => {
        gsap.from(q(".hero-scene"), { scale: 1.08, duration: 2, ease: "site.out" });
        gsap.from(q(".hero-names > *"), { y: 34, duration: 1.2, stagger: 0.1 });
        gsap.from(q(".hero-peacock"), {
          xPercent: (i) => (i ? 60 : -60),
          autoAlpha: 0,
          duration: 1.4,
          delay: 0.2,
        });
      });
    },
    { scope: root, dependencies: [opened] },
  );

  return (
    <section
      ref={root}
      className="hero"
      id="top"
      aria-label={`${t(groom.name)} ${t(ui.weds)} ${t(bride.name)}`}
    >
      <div className="hero-sticky">
        <div className="hero-scene">
          <div className="hero-sun">
            <Art name="sun-rays" className="hero-rays" eager w={800} h={800} />
            <Art name="sun-disc" className="hero-disc" eager w={400} h={400} />
          </div>
          <Art name="birds" className="hero-birds" eager w={400} h={160} />
          <Art name="hero-hills" className="hero-hills" eager w={2400} h={600} />
          <Art name="hero-city" className="hero-city" eager w={2400} h={640} />
          <div className="hero-lake" />
          <Art name="hero-palace" className="hero-palace" eager w={1900} h={970} />
          <div className="hero-water">
            <Art name="hero-palace" className="hero-reflect" eager w={1900} h={970} />
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
          <div className="hero-boat">
            <Art name="boat" eager w={680} h={300} />
          </div>
        </div>

        <div className="hero-names">
          <p className="hero-ganesh" lang="hi">
            {ui.ganesh.hi}
          </p>
          <h1>
            <span>{t(groom.name)}</span>
            <em>{t(ui.weds)}</em>
            <span>{t(bride.name)}</span>
          </h1>
          <p className="hero-date">
            {fmtWeekday(wedding.muhurat.start, lang)}, {fmtDate(wedding.muhurat.start, lang)}
          </p>
          <p className="hero-city-name">{t(wedding.muhurat.city)}</p>
        </div>

        <div className="hero-welcome">
          <p className="hero-padharo">{t(ui.padharo)}</p>
          <p className="hero-padharo-sub">{t(ui.padharoSub)}</p>
        </div>

        <div className="hero-front" aria-hidden="true">
          <div className="hero-arch wide" />
          <div className="hero-arch tall" />
          <div className="hero-floor" />
          <Art name="mala-string" className="hero-mala a" eager w={60} h={720} />
          <Art name="mala-string" className="hero-mala b" eager w={60} h={720} />
          <Art name="toran" className="hero-toran" eager w={600} h={230} />
          <Art name="peacock" className="hero-peacock l" eager w={700} h={1080} />
          <Art name="peacock" className="hero-peacock r" eager w={700} h={1080} />
        </div>

        <p className="hero-hint">
          {t(ui.scroll)}
          <i />
        </p>
      </div>
    </section>
  );
}
