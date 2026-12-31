"use client";

import { useRef } from "react";
import { useInvite } from "@/components/providers/invite";
import { Photo } from "@/components/ui";
import { ui, wedding } from "@/content/wedding";
import { fmtDate, fmtWeekday } from "@/lib/format";
import { gsap, mq, useGSAP } from "@/lib/gsap";

/** Two hands joined under falling rice: the photograph carries the scene, the names carry the page */
export function Hero() {
  const { t, lang, opened } = useInvite();
  const root = useRef<HTMLElement>(null);
  const { groom, bride } = wedding.couple;

  // The photo settles while the curtain parts, then drifts slower than the page on scroll
  useGSAP(
    () => {
      if (!opened) return;
      const q = gsap.utils.selector(root);
      gsap.matchMedia().add(mq.motion, () => {
        gsap.from(q(".hero-in > *"), { y: 26, duration: 1.2, stagger: 0.09 });
        gsap.to(q(".hero-photo"), {
          yPercent: 14,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    },
    { scope: root, dependencies: [opened] },
  );

  return (
    <section ref={root} className="hero" id="top">
      <div className="hero-photo">
        <Photo name="hero-hands" sizes="(max-aspect-ratio: 4/5) 80vh, 100vw" eager />
      </div>
      <div className="hero-in">
        <p className="hero-ganesh">{t(ui.ganesh)}</p>
        <h1>
          <span>{t(groom.name)}</span> <em>{t(ui.weds)}</em> <span>{t(bride.name)}</span>
        </h1>
        <p className="hero-when">
          <span>
            {fmtWeekday(wedding.muhurat.start, lang)}, {fmtDate(wedding.muhurat.start, lang)}
          </span>
          <span>{t(wedding.muhurat.city)}</span>
        </p>
      </div>
      <div className="hero-cta">
        <a className="btn gold" href="#programme">
          {t(ui.programme)}
        </a>
        <a className="btn line" href="#venues">
          {t(ui.venues)}
        </a>
      </div>
    </section>
  );
}
