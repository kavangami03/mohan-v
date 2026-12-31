"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";
import { Gate } from "@/components/gate/gate";
import { useInvite } from "@/components/providers/invite";
import { Hero } from "@/components/sections/hero";
import { ui, wedding } from "@/content/wedding";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

/** The sections below the hero are fetched while the guest reads the curtain, not before it paints */
function useSections() {
  const [sections, setSections] = useState<ComponentType[]>([]);
  useEffect(() => {
    let alive = true;
    const load = (triesLeft: number) =>
      void import("@/components/sections").then(
        (m) => alive && setSections(m.SECTIONS),
        () => alive && triesLeft > 0 && setTimeout(load, 1500, triesLeft - 1),
      );
    const start = () => load(5);
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      alive = false;
      window.removeEventListener("load", start);
    };
  }, []);
  return sections;
}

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
  const sections = useSections();
  const mounted = useStaggeredMount(sections.length, opened);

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
      <TopBar />
      <main key={lang} inert={!opened}>
        <Hero />
        {sections.slice(0, mounted).map((Part, i) => (
          <Part key={i} />
        ))}
      </main>
      {mounted > 0 && mounted === sections.length ? <Dock /> : null}
    </>
  );
}

function TopBar() {
  const { lang, setLang, opened } = useInvite();
  return (
    <div className="bar" inert={!opened}>
      <MusicButton />
      <button
        type="button"
        className="bar-btn"
        lang={lang === "en" ? "hi" : "en"}
        onClick={() => setLang(lang === "en" ? "hi" : "en")}
        aria-label={ui.switchTo[lang]}
      >
        {lang === "en" ? "हिन्दी" : "English"}
      </button>
    </div>
  );
}

function MusicButton() {
  const { lang } = useInvite();
  const [on, setOn] = useState(false);
  const audio = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const fade = (to: number, seconds: number, then?: () => void) => {
      const el = audio.current;
      if (!el) return;
      gsap.killTweensOf(el);
      gsap.to(el, { volume: to, duration: seconds, ease: "none", onComplete: then });
    };
    const play = () => {
      audio.current ??= Object.assign(new Audio(wedding.music.src), { loop: true, volume: 0 });
      audio.current.play().then(
        () => {
          setOn(true);
          fade(0.6, 2.4);
        },
        () => setOn(false), // the browser wants a tap first
      );
    };
    const stop = (seconds = 0.6) => {
      setOn(false);
      fade(0, seconds, () => audio.current?.pause());
    };
    const onToggle = () => (audio.current && !audio.current.paused ? stop() : play());
    const onOpen = () => wedding.music.autoplay && play();
    const onHide = () => {
      if (document.hidden && audio.current && !audio.current.paused) stop(0.1);
    };
    window.addEventListener("invite:music", onToggle);
    window.addEventListener("invite:enter", onOpen);
    document.addEventListener("visibilitychange", onHide);
    return () => {
      window.removeEventListener("invite:music", onToggle);
      window.removeEventListener("invite:enter", onOpen);
      document.removeEventListener("visibilitychange", onHide);
      audio.current?.pause();
    };
  }, []);

  return (
    <button
      type="button"
      className="bar-btn music"
      onClick={() => window.dispatchEvent(new Event("invite:music"))}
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

const LINKS = ["invitation", "programme", "venues", "host"];

/** Quick links, shown once the guest has walked past the hero. The section on screen is marked. */
function Dock() {
  const { lang, t } = useInvite();
  const [show, setShow] = useState(false);
  const [here, setHere] = useState("");
  useGSAP(
    () => {
      ScrollTrigger.create({
        trigger: "#invitation",
        start: "top 60%",
        endTrigger: ".end",
        end: "top 70%",
        onToggle: (s) => setShow(s.isActive),
      });
      LINKS.forEach((id) =>
        ScrollTrigger.create({
          trigger: `#${id}`,
          start: "top 50%",
          end: "bottom 50%",
          onToggle: (s) => setHere((old) => (s.isActive ? id : old === id ? "" : old)),
        }),
      );
    },
    { dependencies: [lang] },
  );
  return (
    <nav className="dock" data-show={show} inert={!show} aria-label={t(ui.quickLinks)}>
      {LINKS.map((id, i) => (
        <a key={id} href={`#${id}`} aria-current={here === id ? "location" : undefined}>
          {ui.nav[lang][i]}
        </a>
      ))}
    </nav>
  );
}
