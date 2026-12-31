"use client";

import { useRef, useState } from "react";
import { useInvite } from "@/components/providers/invite";
import { Photo, PhoneIcon, PinIcon, Section, useReveals } from "@/components/ui";
import { ui, wedding, type Contact, type FamilyGroup } from "@/content/wedding";
import { fmtDate, fmtPhone, fmtWeekday, mapsLink } from "@/lib/format";

/* ── The three places on the card ── */
export function Venues() {
  const { t } = useInvite();
  return (
    <Section id="venues" className="venues" labelledBy="venues-t">
      <h2 id="venues-t" data-title>
        {t(ui.venues)}
      </h2>
      <ul className="venue-list">
        {wedding.venues.map((v) => (
          <li key={v.id} data-r>
            <h3>{t(v.label)}</h3>
            <address>
              <b>{t(v.name)}</b>
              {t(v.address)}
            </address>
            <a className="btn" href={mapsLink(v)} target="_blank" rel="noopener noreferrer">
              <PinIcon />
              {t(ui.directions)}
              <span className="sr-only">: {t(v.label)}</span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* ── Families and the children's manuhaar ── */
function Names({ group }: { group: FamilyGroup }) {
  const { t } = useInvite();
  return (
    <ul>
      {group.names.map((n) => (
        <li key={n.name.en}>
          {t(n.name)}
          {n.place ? <span> ({t(n.place)})</span> : null}
        </li>
      ))}
    </ul>
  );
}

export function Family() {
  const { t } = useInvite();
  const [hosts, ...groups] = wedding.family;
  const { children } = wedding;
  return (
    <>
      <Section className="family" labelledBy="family-t">
        <div className="family-hosts">
          <h2 id="family-t" data-title>
            {t(hosts.label)}
          </h2>
          <div data-r>
            <Names group={hosts} />
          </div>
        </div>
        <div className="family-grid">
          {groups.map((g) => (
            <div key={g.id} className={`family-one ${g.id}`} data-r>
              <h3>{t(g.label)}</h3>
              <Names group={g} />
            </div>
          ))}
        </div>
      </Section>
      <Section className="kids" labelledBy="kids-t">
        <div className="kids-photo">
          <Photo name="marigolds" sizes="100vw" />
        </div>
        <div className="kids-card" data-r>
          <h2 id="kids-t">{t(children.title)}</h2>
          <blockquote>{t(children.text)}</blockquote>
          <p>{t(children.names)}</p>
          <h3>{t(children.alsoTitle)}</h3>
          <p>{t(children.alsoNames)}</p>
        </div>
      </Section>
    </>
  );
}

/* ── The host and the family's businesses ── */
function Calls({ contact }: { contact: Contact }) {
  const { t } = useInvite();
  return (
    <p className="calls">
      {contact.phones.map((phone) => (
        <a key={phone} className="btn line" href={`tel:+91${phone}`}>
          <PhoneIcon />
          <span className="sr-only">
            {t(ui.call)}: {t(contact.name)},{" "}
          </span>
          {fmtPhone(phone)}
        </a>
      ))}
    </p>
  );
}

export function Host() {
  const { t } = useInvite();
  const { host, firms } = wedding;
  return (
    <Section id="host" className="host" labelledBy="host-t">
      <div className="host-main" data-r>
        <h2 id="host-t">{t(ui.host)}</h2>
        <p className="host-name">{t(host.name)}</p>
        <address>{t(host.address)}</address>
        <Calls contact={host} />
      </div>
      <div className="host-firms" data-r>
        <h3>{t(ui.firms)}</h3>
        <ul>
          {firms.map((firm) => (
            <li key={firm.id}>
              <h4>{t(firm.name)}</h4>
              <address>{t(firm.address)}</address>
              <Calls contact={firm} />
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

/* ── Goodbye: one lamp among the petals ── */
export function Closing() {
  const { t, lang } = useInvite();
  const root = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);
  const { groom, bride } = wedding.couple;
  const { credit } = wedding.music;
  useReveals(root);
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
      <div className="end-photo">
        <Photo name="closing-diya" sizes="(max-aspect-ratio: 4/5) 80vh, 100vw" />
      </div>
      <div className="end-in">
        <p className="end-big" data-title>
          {t(ui.comeAlong)}
        </p>
        <p className="end-names" data-r>
          {t(groom.name)} {t(ui.weds)} {t(bride.name)}
          <span>
            {fmtWeekday(wedding.muhurat.start, lang)}, {fmtDate(wedding.muhurat.start, lang)}
          </span>
        </p>
        <div data-r>
          <button type="button" className="btn gold" onClick={share}>
            <span aria-live="polite">{copied ? t(ui.copied) : t(ui.share)}</span>
          </button>
        </div>
      </div>
      {credit ? (
        <p className="end-credit">
          {t(ui.musicBy)}:{" "}
          <a href={credit.href} target="_blank" rel="noopener noreferrer">
            {credit.text}
          </a>
        </p>
      ) : null}
    </footer>
  );
}
