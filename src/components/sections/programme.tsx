"use client";

import { useRef, type ReactNode } from "react";
import { useInvite } from "@/components/providers/invite";
import { Art, CalIcon, Heading, PinIcon, Section, useReveals } from "@/components/ui";
import { ui, wedding, type WeddingDay, type WeddingEvent } from "@/content/wedding";
import { calendarLink, digits, fmtDate, fmtTime, fmtWeekday, mapsLink } from "@/lib/format";
import { gsap, mq } from "@/lib/gsap";
import { pauseOffscreen, useLazyGSAP } from "@/lib/lazy-motion";

const venueOf = (id: string) => wedding.venues.find((v) => v.id === id) ?? wedding.venues[0];
const coupleLine = (lang: "en" | "hi") =>
  `${wedding.couple.groom.name[lang]} ${ui.weds[lang]} ${wedding.couple.bride.name[lang]}`;

function EventCard({ ev }: { ev: WeddingEvent }) {
  const { t, lang } = useInvite();
  const venue = venueOf(ev.venue);
  return (
    <li className="ev" data-ev={ev.id}>
      <div className="ev-emblem" data-pop>
        <Art name={`emblem-${ev.emblem}`} w={400} h={400} />
      </div>
      <div className="ev-card" data-r>
        <p className="ev-time">
          <time dateTime={`${ev.start}:00${wedding.muhurat.utcOffset}`}>
            {fmtTime(ev.start, lang)}
          </time>{" "}
          {ev.end ? (
            <>
              <span aria-hidden="true">–</span>{" "}
              <time dateTime={`${ev.end}:00${wedding.muhurat.utcOffset}`}>
                {fmtTime(ev.end, lang)}
              </time>
            </>
          ) : (
            t(ui.onwards)
          )}
        </p>
        <h3>{t(ev.title)}</h3>
        <p className="ev-text">{t(ev.text)}</p>
        <a className="ev-venue" href={mapsLink(venue)} target="_blank" rel="noopener noreferrer">
          <PinIcon />
          <span>
            <b>{t(venue.name)}</b>
            <span>{t(venue.address)}</span>
            <u>{t(ui.directions)}</u>
          </span>
        </a>
        <div className="ev-meta">
          {ev.dress ? (
            <p>
              {t(ui.dress)}: <b>{t(ev.dress)}</b>
            </p>
          ) : null}
          <a
            className="ev-cal"
            href={calendarLink(
              ev,
              `${t(ev.title)} | ${coupleLine(lang)}`,
              `${t(venue.name)}, ${t(venue.address)}`,
            )}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${t(ui.calendar)}: ${t(ev.title)}`}
          >
            <CalIcon />
            {t(ui.calendar)}
          </a>
        </div>
      </div>
    </li>
  );
}

function Day({
  day,
  index,
  events,
  children,
}: {
  day: WeddingDay;
  index: number;
  events: WeddingEvent[];
  children?: ReactNode;
}) {
  const { t, lang } = useInvite();
  const root = useRef<HTMLElement>(null);
  useReveals(root);
  useLazyGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.matchMedia().add(mq.motion, () => {
      gsap.from(q(".day-thread"), {
        scaleY: 0,
        transformOrigin: "50% 0%",
        ease: "none",
        scrollTrigger: {
          trigger: q(".day-list"),
          start: "top 72%",
          end: "bottom 60%",
          scrub: 0.6,
        },
      });
    });
  }, root);
  return (
    <section
      ref={root}
      className={`sec day day-${day.theme}`}
      id={day.id}
      aria-labelledby={`${day.id}-t`}
    >
      <div className="day-pattern" aria-hidden="true" />
      <div className="day-grid">
        <header className="day-head">
          <div className="day-arch">
            <div className="day-arch-in">
              <p className="day-no">
                {t(ui.day)} {digits(index + 1, lang)}
              </p>
              <h2 id={`${day.id}-t`} data-title>
                {t(day.title)}
              </h2>
              <p className="day-date">
                {fmtWeekday(day.date, lang)}
                <b>{fmtDate(day.date, lang)}</b>
              </p>
              <p className="day-tithi">{t(day.tithi)}</p>
            </div>
          </div>
          <p className="day-line" data-r>
            {t(day.line)}
          </p>
        </header>
        <div className="day-list">
          <i className="day-thread" aria-hidden="true" />
          <ol>
            {events.map((ev) => (
              <EventCard key={ev.id} ev={ev} />
            ))}
          </ol>
        </div>
      </div>
      {children}
    </section>
  );
}

/* Sangeet: a starlit stage between haldi and the wedding */
function SangeetNight({ ev }: { ev: WeddingEvent }) {
  const { t } = useInvite();
  const root = useRef<HTMLElement>(null);
  useReveals(root);
  useLazyGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.matchMedia().add(mq.motion, () => {
      const loops = [
        gsap.to(q(".sg-lamp"), {
          rotation: (i) => (i % 2 ? 5 : -5),
          transformOrigin: "50% 0%",
          duration: 2.6,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          stagger: 0.3,
          paused: true,
        }),
        gsap.to(q(".sg-dancer"), {
          rotation: (i) => (i % 2 ? -5 : 5),
          y: -14,
          transformOrigin: "50% 100%",
          duration: 0.75,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          stagger: 0.18,
          paused: true,
        }),
        gsap.to(q(".sg-stars"), {
          opacity: 0.45,
          duration: 1.8,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          stagger: 0.9,
          paused: true,
        }),
      ];
      pauseOffscreen(root.current!, (on) => loops.forEach((l) => l.paused(!on)));
      gsap.fromTo(
        q(".sg-moon"),
        { y: 160 },
        {
          y: -60,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        },
      );
      gsap.from(q(".sg-dancer"), {
        yPercent: 60,
        opacity: 0,
        duration: 1.1,
        stagger: 0.14,
        ease: "back.out(1.4)",
        scrollTrigger: { trigger: q(".sg-floor"), start: "top 92%" },
      });
    });
  }, root);
  return (
    <section ref={root} className="sec sg" aria-labelledby="sg-t">
      <div className="sg-sky" aria-hidden="true">
        <i className="sg-stars a" />
        <i className="sg-stars b" />
        <i className="sg-moon" />
        <div className="sg-lamps">
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <Art key={i} name="lantern" className="sg-lamp" w={120} h={320} />
          ))}
        </div>
        <i className="sg-city" />
      </div>
      <div className="sg-inner">
        <h2 id="sg-t" data-title>
          {t(ui.sangeetTitle)}
        </h2>
        <ol className="sg-card">
          <EventCard ev={ev} />
        </ol>
      </div>
      <div className="sg-floor" aria-hidden="true">
        <Art name="drummer" className="sg-dancer" w={300} h={540} />
        <Art name="dancer" className="sg-dancer" w={440} h={600} />
        <Art name="dancer" className="sg-dancer big" w={440} h={600} />
        <Art name="dancer" className="sg-dancer" w={440} h={600} />
        <Art name="shehnai" className="sg-dancer" w={330} h={540} />
      </div>
    </section>
  );
}

/* The procession crosses the dunes as you scroll */
function BaraatWalk({ ev }: { ev: WeddingEvent }) {
  const { t, lang } = useInvite();
  const root = useRef<HTMLElement>(null);
  useLazyGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.matchMedia().add(mq.motion, () => {
      const strip = q(".bw-strip")[0] as HTMLElement;
      const bob = gsap.to(q(".bw-fig"), {
        y: -9,
        rotation: (i) => (i % 2 ? 1.1 : -1.1),
        transformOrigin: "50% 100%",
        duration: 0.55,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: { each: 0.13 },
        paused: true,
      });
      pauseOffscreen(root.current!, (on) => bob.paused(!on));
      gsap
        .timeline({
          defaults: { ease: "none", duration: 1 },
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        })
        .fromTo(
          strip,
          { x: () => -strip.offsetWidth + window.innerWidth * 0.42 },
          { x: () => window.innerWidth * 0.78 },
          0,
        )
        .fromTo(q(".bw-dunes.back"), { xPercent: -4 }, { xPercent: -12 }, 0)
        .fromTo(q(".bw-dunes.front"), { xPercent: -2 }, { xPercent: -22 }, 0)
        .fromTo(
          q(".bw-sun"),
          { y: () => window.innerHeight * -0.04 },
          { y: () => window.innerHeight * 0.2 },
          0,
        )
        .fromTo(q(".bw-fort"), { xPercent: 0 }, { xPercent: -10 }, 0);
    });
  }, root);
  return (
    <section ref={root} className="bw" aria-labelledby="bw-t">
      <div className="bw-sticky">
        <div className="bw-sun" aria-hidden="true">
          <Art name="sun-disc" w={400} h={400} />
        </div>
        <Art name="hero-hills" className="bw-fort" w={2400} h={600} />
        <Art name="dunes" className="bw-dunes back" w={2400} h={500} />
        <div className="bw-text">
          <h2 id="bw-t">{t(ui.baraatTitle)}</h2>
          <p>
            {fmtWeekday(ev.start, lang)}, {fmtTime(ev.start, lang)}
          </p>
        </div>
        <div className="bw-strip" aria-hidden="true">
          <Art name="camel" className="bw-fig camel" w={1536} h={1600} />
          <Art name="torchbearer" className="bw-fig man" w={300} h={640} />
          <Art name="elephant" className="bw-fig ele" w={1536} h={1400} />
          <Art name="torchbearer" className="bw-fig man" w={300} h={640} />
          <Art name="horse" className="bw-fig horse" w={1536} h={1790} />
          <Art name="torchbearer" className="bw-fig man" w={300} h={640} />
          <Art name="dancer" className="bw-fig man" w={440} h={600} />
          <Art name="drummer" className="bw-fig man" w={300} h={540} />
          <Art name="shehnai" className="bw-fig man" w={330} h={540} />
        </div>
        <Art name="dune-front" className="bw-dunes front" w={2400} h={200} />
      </div>
    </section>
  );
}

export function Programme() {
  const { t } = useInvite();
  const [, d2, d3] = wedding.days;
  const sangeet = d2?.events.find((e) => e.emblem === "sangeet");
  const baraat = d3?.events.find((e) => e.emblem === "baraat");
  return (
    <div id="programme">
      <Section className="prog-head">
        <Heading title={t(ui.programme)} sub={t(ui.programmeSub)} />
      </Section>
      {wedding.days.map((day, i) => (
        <div key={day.id}>
          {day === d3 && baraat ? <BaraatWalk ev={baraat} /> : null}
          <Day
            day={day}
            index={i}
            events={day === d2 ? day.events.filter((e) => e !== sangeet) : day.events}
          >
            {day.theme === "mehndi" ? (
              <Art name="parrot" className="day-deco parrot" w={200} h={260} />
            ) : null}
            {day.theme === "vivah" ? (
              <Art name="mandap" className="day-deco mandap" w={1000} h={1000} />
            ) : null}
            {day.theme === "vidai" ? (
              <Art name="lotus-row" className="day-deco lotus" w={600} h={120} />
            ) : null}
          </Day>
          {day === d2 && sangeet ? <SangeetNight ev={sangeet} /> : null}
        </div>
      ))}
    </div>
  );
}
