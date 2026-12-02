"use client";

import { useRef, useState } from "react";
import { Garland } from "@/components/fx/garland";
import { useInvite } from "@/components/providers/invite";
import { Art, Heading, PinIcon, Section, useReveals } from "@/components/ui";
import { ui, wedding } from "@/content/wedding";
import { digits, fmtDate, mapsLink } from "@/lib/format";
import { gsap, mq } from "@/lib/gsap";
import { useLazyGSAP } from "@/lib/lazy-motion";

/* ── Illustrated map with one link per place ── */
export function Venues() {
  const { t, lang } = useInvite();
  const root = useRef<HTMLDivElement>(null);
  useLazyGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.matchMedia().add(mq.motion, () => {
      gsap.from(q(".map-pin"), {
        y: -90,
        autoAlpha: 0,
        duration: 0.9,
        stagger: 0.16,
        ease: "bounce.out",
        scrollTrigger: { trigger: q(".map"), start: "top 60%" },
      });
    });
  }, root);
  return (
    <Section id="venues" className="venues">
      <div className="border-strip" aria-hidden="true" />
      <Heading title={t(ui.venues)} sub={t(ui.venuesSub)} />
      <div className="venues-grid" ref={root}>
        <div className="map" data-r>
          <Art name="lake-map" className="map-img" w={1200} h={1400} />
          {wedding.venues.map((v, i) => (
            <a
              key={v.id}
              className="map-pin"
              style={{ left: `${v.pin[0]}%`, top: `${v.pin[1]}%` }}
              href={mapsLink(v)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t(v.name)}: ${t(ui.directions)}`}
            >
              <svg viewBox="0 0 60 80" aria-hidden="true">
                <path
                  d="M30 2C13 2 3 14 3 29C3 50 30 78 30 78S57 50 57 29C57 14 47 2 30 2Z"
                  fill="var(--c-sindoor)"
                  stroke="var(--c-gold-l)"
                  strokeWidth="3"
                />
              </svg>
              <span>{digits(i + 1, lang)}</span>
            </a>
          ))}
        </div>
        <div className="venue-col">
          <ol className="venue-list">
            {wedding.venues.map((v, i) => (
              <li key={v.id} data-r>
                <a href={mapsLink(v)} target="_blank" rel="noopener noreferrer">
                  <span className="venue-no">{digits(i + 1, lang)}</span>
                  <span className="venue-txt">
                    <b>{t(v.name)}</b>
                    <span>{t(v.note)}</span>
                    <span>{t(v.address)}</span>
                    <u>
                      <PinIcon />
                      {t(ui.directions)}
                    </u>
                  </span>
                </a>
              </li>
            ))}
          </ol>
          <div className="travel" data-r>
            <h3>{t(ui.travel)}</h3>
            <ul>
              {wedding.travel.map((tr) => (
                <li key={tr.id}>
                  <a href={mapsLink(tr)} target="_blank" rel="noopener noreferrer">
                    <span>{t(tr.label)}</span>
                    <b>{t(tr.name)}</b>
                    <PinIcon />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ── Families and the children's manuhaar ── */
export function Family() {
  const { t } = useInvite();
  return (
    <Section className="family">
      <div className="awning green" aria-hidden="true" />
      <div className="family-mandala" aria-hidden="true">
        <div data-spin="70">
          <Art name="mandala-red" w={800} h={800} />
        </div>
      </div>
      <Heading title={t(ui.family)} />
      <div className="family-grid">
        {wedding.family.map((f) => (
          <div key={f.id} className="family-one" data-r>
            <h3>{t(f.label)}</h3>
            <ul>
              {f.names.map((n) => (
                <li key={n.en}>{t(n)}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <figure className="kids" data-r>
        <Art name="parrot" className="kids-parrot" w={200} h={260} />
        <figcaption>{t(wedding.children.title)}</figcaption>
        <blockquote>{t(wedding.children.text)}</blockquote>
        <p>{t(wedding.children.names)}</p>
      </figure>
    </Section>
  );
}

/* ── Reply ── */
export function Rsvp() {
  const { t, lang } = useInvite();
  const { groom, bride } = wedding.couple;
  const text = `${t(ui.rsvpMessage)} ${t(groom.name)} ${t(ui.weds)} ${t(bride.name)}`;
  return (
    <Section id="rsvp" className="rsvp">
      <div className="rsvp-pattern" aria-hidden="true" />
      <Art name="emblem-thali" className="rsvp-thali" w={600} h={600} />
      <Heading title={t(ui.rsvp)} sub={t(ui.rsvpSub)} />
      <div className="rsvp-grid">
        {wedding.rsvp.map((r) => (
          <div key={r.id} className="rsvp-card" data-r>
            <p>{t(r.label)}</p>
            <h3>{t(r.name)}</h3>
            <a
              className="btn"
              href={`https://wa.me/${r.phone}?text=${encodeURIComponent(text)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t(ui.whatsapp)}
            </a>
            <a className="btn ghost" href={`tel:+${r.phone}`} lang={lang}>
              {t(ui.call)}
            </a>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ── Goodbye: elephants bow in the dunes at dusk ── */
export function Closing() {
  const { t, lang } = useInvite();
  const root = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);
  const { groom, bride } = wedding.couple;
  useReveals(root);
  useLazyGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.matchMedia().add(mq.motion, () => {
      const st = { trigger: root.current, start: "top 75%", end: "bottom bottom", scrub: 1.2 };
      gsap.from(q(".end-ele.l"), { xPercent: -70, ease: "none", scrollTrigger: st });
      gsap.from(q(".end-ele.r"), { xPercent: 70, ease: "none", scrollTrigger: st });
      gsap.from(q(".end-sun"), { y: 220, ease: "none", scrollTrigger: st });
      gsap.from(q(".end-palace"), { yPercent: 30, ease: "none", scrollTrigger: st });
      gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top 30%",
          once: true,
          onEnter: () => window.dispatchEvent(new Event("invite:burst")),
        },
      });
    });
  }, root);
  async function share() {
    const data = {
      title: document.title,
      text: `${t(groom.name)} ${t(ui.weds)} ${t(bride.name)}, ${fmtDate(wedding.muhurat.start, lang)}`,
      url: window.location.origin,
    };
    try {
      if (navigator.share) await navigator.share(data);
      else {
        await navigator.clipboard.writeText(data.url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2400);
      }
    } catch {
      /* the guest closed the share sheet */
    }
  }
  return (
    <footer ref={root} className="end">
      <div className="end-torans">
        <Garland swag={290} />
      </div>
      <div className="end-sun" aria-hidden="true">
        <Art name="sun-rays" w={800} h={800} />
        <Art name="name-plate" w={600} h={600} />
      </div>
      <div className="end-text">
        <p className="end-thanks" data-r>
          {t(ui.thanks)}
        </p>
        <p className="end-big" data-title>
          {t(ui.padharo)}
        </p>
        <p className="end-names" data-r>
          {t(groom.name)} {t(ui.weds)} {t(bride.name)}
        </p>
        <button type="button" className="btn" onClick={share} data-r>
          <span aria-live="polite">{copied ? t(ui.copied) : t(ui.share)}</span>
        </button>
      </div>
      <div className="end-scene" aria-hidden="true">
        <Art name="hero-palace" className="end-palace" w={1900} h={970} />
        <Art name="dunes" className="end-dunes" w={2400} h={500} />
        <Art name="elephant" className="end-ele l" w={1536} h={1400} />
        <div className="end-flip">
          <Art name="elephant" className="end-ele r" w={1536} h={1400} />
        </div>
      </div>
      {wedding.music.credit ? (
        <p className="end-credit">
          {lang === "en" ? "Music" : "संगीत"}:{" "}
          <a href={wedding.music.credit.href} target="_blank" rel="noopener noreferrer">
            {wedding.music.credit.text}
          </a>
        </p>
      ) : null}
      <div className="border-strip" aria-hidden="true" />
    </footer>
  );
}
