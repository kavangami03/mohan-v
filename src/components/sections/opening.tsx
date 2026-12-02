"use client";

import { useEffect, useRef, useState } from "react";
import { Ganesha } from "@/components/art/ganesha";
import { PeacockFan } from "@/components/art/peacock-fan";
import { Chunri } from "@/components/fx/chunri";
import { Garland } from "@/components/fx/garland";
import { useInvite } from "@/components/providers/invite";
import { Art, Heading, Section, useReveals } from "@/components/ui";
import { shlok, ui, wedding } from "@/content/wedding";
import { digits, fmtDate, fmtTime, fmtWeekday, mapsLink } from "@/lib/format";
import { gsap, mq, SplitText } from "@/lib/gsap";
import { useLazyGSAP } from "@/lib/lazy-motion";

/* ── Invocation: Ganesha is drawn, the shlok lights up word by word ── */
export function Invocation() {
  const { t, lang } = useInvite();
  const root = useRef<HTMLElement>(null);
  useReveals(root);
  useLazyGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.matchMedia().add(mq.motion, () => {
      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: q(".inv-ganesha"),
            start: "top 88%",
            end: "center 42%",
            scrub: 1.1,
          },
        })
        .from(q(".gl"), { drawSVG: "0%", duration: 1, stagger: 0.02 })
        .from(q(".gf"), { opacity: 0, duration: 0.6, stagger: 0.03 }, 0.7)
        .from(q(".inv-painted"), { opacity: 0, duration: 0.9 }, 1.3);
      const split = SplitText.create(q(".inv-shlok"), { type: "words", aria: "none" });
      gsap.fromTo(
        split.words,
        { opacity: 0.16 },
        {
          opacity: 1,
          stagger: 0.5,
          ease: "none",
          scrollTrigger: {
            trigger: q(".inv-shlok"),
            start: "top 82%",
            end: "bottom 46%",
            scrub: 0.6,
          },
        },
      );
    });
  }, root);
  return (
    <section ref={root} className="sec inv">
      <div className="inv-pattern" aria-hidden="true" />
      <div className="inv-mandala" aria-hidden="true">
        <Art name="mandala-gold" w={800} h={800} />
      </div>
      <div className="inv-inner">
        <div className="inv-ganesha">
          <Ganesha className="inv-lines" />
          <Art name="ganesha" className="inv-painted" w={720} h={720} />
        </div>
        <p className="inv-title" data-title lang="hi">
          {ui.ganesh.hi}
        </p>
        <p className="inv-shlok" lang={lang === "hi" ? "hi" : "sa-Latn"}>
          {shlok[lang].map((line) => (
            <span key={line}>{line} </span>
          ))}
        </p>
        <p className="inv-meaning" data-r>
          {t(ui.shlokMeaning)}
        </p>
      </div>
    </section>
  );
}

/* ── The letter: a royal farman unrolls as you scroll ── */
export function Letter() {
  const { t, lang } = useInvite();
  const root = useRef<HTMLElement>(null);
  const { groom, bride } = wedding.couple;
  const m = wedding.muhurat;
  const venue = wedding.venues[0];
  useLazyGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.matchMedia().add(mq.motion, () => {
      const paper = q(".scroll-paper")[0] as HTMLElement;
      const hidden = () => paper.offsetHeight * 0.94;
      gsap
        .timeline({
          defaults: { ease: "none", duration: 1 },
          scrollTrigger: {
            trigger: root.current,
            start: "top 62%",
            end: () => `+=${paper.offsetHeight * 0.82}`,
            scrub: 1.1,
            invalidateOnRefresh: true,
          },
        })
        .fromTo(q(".scroll-mask"), { y: () => -hidden() }, { y: 0 }, 0)
        .fromTo(paper, { y: hidden }, { y: 0 }, 0)
        .fromTo(q(".scroll-rod.bottom"), { y: () => -hidden() }, { y: 0 }, 0);
      gsap.from(q(".scroll-seal"), {
        scale: 2.4,
        opacity: 0,
        rotation: -40,
        duration: 0.7,
        ease: "power4.in",
        scrollTrigger: { trigger: q(".scroll-seal"), start: "top 84%" },
      });
    });
  }, root);
  return (
    <section ref={root} className="sec letter" id="letter">
      <div className="letter-pattern" aria-hidden="true" />
      <div className="letter-torans">
        <Garland swag={290} />
      </div>
      <div className="scroll">
        <div className="scroll-rod top" aria-hidden="true" />
        <div className="scroll-mask">
          <div className="scroll-paper">
            {["tl", "tr", "bl", "br"].map((c) => (
              <Art key={c} name="corner-gold" className={`corner ${c}`} w={260} h={260} />
            ))}
            <p className="scroll-om" lang="hi">
              {ui.ganesh.hi}
            </p>
            <p className="scroll-to">{t(ui.letterTo)}</p>
            <p className="scroll-body">{t(ui.letterBody)}</p>
            <div className="scroll-couple">
              <div>
                <h2>{t(groom.full)}</h2>
                <p>{t(groom.grandparents)}</p>
                <p>
                  {t(groom.relation)}: {t(groom.parents)}
                </p>
                <p>{t(groom.place)}</p>
              </div>
              <span className="scroll-sang">{t(ui.weds)}</span>
              <div>
                <h2>{t(bride.full)}</h2>
                <p>{t(bride.grandparents)}</p>
                <p>
                  {t(bride.relation)}: {t(bride.parents)}
                </p>
                <p>{t(bride.place)}</p>
              </div>
            </div>
            <div className="scroll-muhurat">
              <p className="scroll-label">{t(ui.muhurat)}</p>
              <p className="scroll-when">
                {fmtWeekday(m.start, lang)}, {fmtDate(m.start, lang)}
              </p>
              <p className="scroll-time">{fmtTime(m.start, lang)}</p>
              <p>{t(m.tithi)}</p>
              <a
                className="scroll-place"
                href={mapsLink(venue)}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t(venue.name)}, {t(venue.address)}
              </a>
            </div>
            <p className="scroll-close">{t(ui.letterClose)}</p>
            <div className="scroll-seal" aria-hidden="true">
              <span>{t(wedding.couple.initials)}</span>
            </div>
          </div>
        </div>
        <div className="scroll-rod bottom" aria-hidden="true" />
      </div>
    </section>
  );
}

/* ── Two jharokhas open to show the couple ── */
export function Couple() {
  const { t, lang } = useInvite();
  const root = useRef<HTMLDivElement>(null);
  const { groom, bride } = wedding.couple;
  useLazyGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.matchMedia().add(mq.motion, () => {
      q(".jh").forEach((jh) => {
        const s = gsap.utils.selector(jh);
        gsap
          .timeline({
            scrollTrigger: {
              trigger: jh,
              start: "top 58%",
              toggleActions: "play none none reverse",
            },
          })
          .to(s(".jh-shutter.l"), { rotationY: -112, duration: 1.6, ease: "door" }, 0)
          .to(s(".jh-shutter.r"), { rotationY: 112, duration: 1.6, ease: "door" }, 0)
          .from(s(".jh-person"), { yPercent: 16, scale: 0.94, duration: 1.5 }, 0.35);
      });
      gsap.from(q(".knot path"), {
        drawSVG: "50% 50%",
        ease: "none",
        scrollTrigger: { trigger: q(".knot"), start: "top 85%", end: "top 45%", scrub: 0.8 },
      });
    });
    gsap.matchMedia().add(mq.reduce, () => {
      gsap.set(q(".jh-shutter"), { autoAlpha: 0 });
    });
  }, root);
  return (
    <Section id="couple" className="couple">
      <Chunri />
      <Heading title={t(ui.coupleTitle)} sub={t(ui.coupleSub)} />
      <div className="couple-row" ref={root}>
        {[
          { p: groom, art: "groom", h: 860 },
          { p: bride, art: "bride", h: 800 },
        ].map(({ p, art, h }) => (
          <article key={art} className={`couple-one ${art}`}>
            <div className="jh">
              <div className="jh-window">
                <Art name={art} className="jh-person" w={600} h={h} />
                <div className="jh-shutter l" />
                <div className="jh-shutter r" />
              </div>
              <Art name="jharokha-frame" className="jh-frame" w={900} h={1380} />
            </div>
            <h3 data-title>{t(p.full)}</h3>
            <p data-r>
              {t(p.relation)}: {t(p.parents)}
            </p>
            <p data-r>{t(p.place)}</p>
          </article>
        ))}
        <svg
          className="knot"
          viewBox="0 0 320 200"
          aria-hidden="true"
          fill="none"
          strokeWidth="13"
          strokeLinecap="round"
        >
          <path
            stroke="var(--c-red)"
            d="M6 70C70 20 110 30 150 80C176 112 206 150 238 118C262 92 226 56 196 82C168 108 150 140 112 150"
          />
          <path
            stroke="var(--c-kesar)"
            d="M314 70C250 20 210 30 170 80C144 112 114 150 82 118C58 92 94 56 124 82C152 108 170 140 208 150"
          />
        </svg>
        <span className="sr-only">{lang === "en" ? "Sacred knot, gathbandhan" : "गठबंधन"}</span>
      </div>
    </Section>
  );
}

/* ── Countdown under a dancing peacock ── */
const pad = (v: number) => String(v).padStart(2, "0");
export function Countdown() {
  const { t, lang } = useInvite();
  const root = useRef<HTMLDivElement>(null);
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const target = new Date(`${wedding.muhurat.start}:00${wedding.muhurat.utcOffset}`).getTime();
    const tick = () => setLeft(Math.max(0, target - Date.now()));
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, 1000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, []);
  useLazyGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.matchMedia().add(mq.motion, () => {
      gsap.from(q(".pf"), {
        rotation: (_, el: Element) => Number((el as SVGElement).dataset.a) * 0.04,
        ease: "power3.inOut",
        duration: 1.9,
        stagger: { each: 0.008, from: "center" },
        scrollTrigger: { trigger: root.current, start: "top 55%" },
      });
    });
  }, root);
  const s = left === null ? null : Math.floor(left / 1000);
  const values =
    s === null
      ? ["--", "--", "--", "--"]
      : [
          String(Math.floor(s / 86400)),
          pad(Math.floor(s / 3600) % 24),
          pad(Math.floor(s / 60) % 60),
          pad(s % 60),
        ];
  return (
    <Section className="count">
      <div className="awning pink" aria-hidden="true" />
      <div ref={root} className="count-inner">
        <PeacockFan className="count-peacock" />
        <h2 data-title>{s === 0 ? t(ui.countdownDone) : t(ui.countdown)}</h2>
        <div className="count-cells" role="timer" aria-live="off">
          {values.map((v, i) => (
            <div key={i} className="count-cell" data-r>
              <strong>{digits(v, lang)}</strong>
              <span>{ui.units[lang][i]}</span>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
