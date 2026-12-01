"use client";

import { useEffect, useRef, useState } from "react";
import { Petals } from "@/components/fx/petals";
import { Gate } from "@/components/gate/gate";
import { useInvite } from "@/components/providers/invite";
import { Closing, Family, Rsvp, Venues } from "@/components/sections/closing";
import { Hero } from "@/components/sections/hero";
import { Countdown, Couple, Invocation, Letter } from "@/components/sections/opening";
import { PROGRAMME } from "@/components/sections/programme";
import { ui, wedding } from "@/content/wedding";
import { ScrollTrigger, useGSAP } from "@/lib/gsap";
import { Raag } from "@/lib/raag";

const SECTIONS = [
  Invocation,
  Letter,
  Couple,
  Countdown,
  ...PROGRAMME,
  Venues,
  Family,
  Rsvp,
  Closing,
];

/** After the doors open, one section mounts per idle moment, so nothing ever blocks the first scroll */
function useStaggeredMount(total: number, go: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!go || count >= total) return;
    const next = () => setCount((c) => c + 1);
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(next, { timeout: 160 });
      return () => window.cancelIdleCallback(id);
    }
    const t = setTimeout(next, 60);
    return () => clearTimeout(t);
  }, [go, count, total]);
  return count;
}

export function Invitation() {
  const { lang, opened } = useInvite();
  const mounted = useStaggeredMount(SECTIONS.length, opened);

  // Text height changes with language and font loading: re-measure scroll positions
  useEffect(() => {
    let alive = true;
    const refresh = () => alive && ScrollTrigger.refresh();
    const id = requestAnimationFrame(refresh);
    void document.fonts.ready.then(refresh);
    return () => {
      alive = false;
      cancelAnimationFrame(id);
    };
  }, [lang]);

  return (
    <>
      <Gate />
      <Petals />
      <TopBar />
      <main key={lang} inert={!opened}>
        <Hero />
        {SECTIONS.slice(0, mounted).map((Part, i) => (
          <Part key={i} />
        ))}
      </main>
      {mounted === SECTIONS.length ? <Dock /> : null}
    </>
  );
}

function TopBar() {
  const { lang, setLang, opened, t } = useInvite();
  return (
    <div className="bar" inert={!opened}>
      <a
        href="#top"
        className="bar-mark"
        aria-label={`${wedding.couple.groom.name[lang]} ${ui.weds[lang]} ${wedding.couple.bride.name[lang]}`}
      >
        {t(wedding.couple.initials)}
      </a>
      <div className="bar-right">
        <MusicButton />
        <button
          type="button"
          className="bar-btn lang"
          lang={lang === "en" ? "hi" : "en"}
          onClick={() => setLang(lang === "en" ? "hi" : "en")}
          aria-label={ui.switchTo[lang]}
        >
          {lang === "en" ? "हिन्दी" : "English"}
        </button>
      </div>
    </div>
  );
}

function MusicButton() {
  const { lang } = useInvite();
  const [on, setOn] = useState(false);
  const raag = useRef<Raag | null>(null);
  const audio = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const pause = () => {
      if (!document.hidden) return;
      raag.current?.stop();
      audio.current?.pause();
      setOn(false);
    };
    document.addEventListener("visibilitychange", pause);
    return () => {
      document.removeEventListener("visibilitychange", pause);
      raag.current?.stop();
      audio.current?.pause();
    };
  }, []);

  function toggle() {
    const next = !on;
    if (wedding.music.src) {
      audio.current ??= Object.assign(new Audio(wedding.music.src), { loop: true, volume: 0.6 });
      if (next) void audio.current.play();
      else audio.current.pause();
    } else {
      raag.current ??= new Raag();
      if (next) void raag.current.start();
      else raag.current.stop();
    }
    setOn(next);
  }
  return (
    <button
      type="button"
      className="bar-btn music"
      onClick={toggle}
      aria-pressed={on}
      aria-label={ui.music[lang][on ? 1 : 0]}
      data-on={on}
    >
      <i />
      <i />
      <i />
      <i />
    </button>
  );
}

/** Quick links, shown once the guest has walked past the hero */
function Dock() {
  const { lang } = useInvite();
  const ref = useRef<HTMLElement>(null);
  const [show, setShow] = useState(false);
  useGSAP(
    () => {
      ScrollTrigger.create({
        trigger: "#letter",
        start: "top 80%",
        end: "max",
        onToggle: (s) => setShow(s.isActive),
      });
      ScrollTrigger.create({
        trigger: ".end",
        start: "top 55%",
        end: "max",
        onEnter: () => setShow(false),
        onLeaveBack: () => setShow(true),
      });
    },
    { dependencies: [lang] },
  );
  const links = ["#couple", "#programme", "#venues", "#rsvp"];
  return (
    <nav
      ref={ref}
      className="dock"
      data-show={show}
      inert={!show}
      aria-label={lang === "en" ? "Quick links" : "त्वरित लिंक"}
    >
      {links.map((href, i) => (
        <a key={href} href={href}>
          {ui.nav[lang][i]}
        </a>
      ))}
    </nav>
  );
}
