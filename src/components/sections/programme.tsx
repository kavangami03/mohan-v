"use client";

import { useInvite } from "@/components/providers/invite";
import { CalIcon, Photo, PinIcon, Section } from "@/components/ui";
import { ui, wedding, type WeddingEvent } from "@/content/wedding";
import { calendarLink, fmtDayNumber, fmtMonth, fmtTime, fmtWeekday, mapsLink } from "@/lib/format";

function EventRow({ ev }: { ev: WeddingEvent }) {
  const { t, lang } = useInvite();
  const { groom, bride } = wedding.couple;
  const venue = wedding.venues.find((v) => v.id === ev.venue);
  const zone = wedding.muhurat.utcOffset;
  return (
    <li className="ev" data-r>
      <div className="ev-photo">
        <div data-zoom>
          <Photo
            name={`event-${ev.id}`}
            sizes="(max-width: 575px) 34vw, (max-width: 1199px) 30vw, 300px"
          />
        </div>
      </div>
      <div className="ev-text">
        <h4>{t(ev.title)}</h4>
        <p className="ev-time">
          <time dateTime={`${ev.start}:00${zone}`}>{fmtTime(ev.start, lang)}</time>
          {ev.end ? (
            <>
              {" "}
              {t(ui.timeTo)}{" "}
              <time dateTime={`${ev.end}:00${zone}`}>{fmtTime(ev.end, lang, true)}</time>{" "}
              {t(ui.timeEnd)}
            </>
          ) : null}
        </p>
        {venue ? (
          <p className="ev-venue">
            {t(venue.name)}, {t(venue.address)}
          </p>
        ) : null}
        <p className="ev-links">
          {venue ? (
            <a href={mapsLink(venue)} target="_blank" rel="noopener noreferrer">
              <PinIcon />
              {t(ui.map)}
              <span className="sr-only">: {t(ev.title)}</span>
            </a>
          ) : null}
          <a
            href={calendarLink(
              ev,
              `${t(ev.title)} | ${t(groom.name)} ${t(ui.weds)} ${t(bride.name)}`,
              venue && `${t(venue.name)}, ${t(venue.address)}`,
            )}
            target="_blank"
            rel="noopener noreferrer"
          >
            <CalIcon />
            {t(ui.calendar)}
            <span className="sr-only">: {t(ev.title)}</span>
          </a>
        </p>
      </div>
    </li>
  );
}

export function Programme() {
  const { t, lang } = useInvite();
  return (
    <Section id="programme" className="prog" labelledBy="prog-t">
      <h2 id="prog-t" data-title>
        {t(ui.programme)}
      </h2>
      <ol className="days">
        {wedding.days.map((day) => (
          <li key={day.id} className="day">
            <h3 className="day-head">
              <b>{fmtDayNumber(day.date)}</b>
              <span>
                <span>{fmtMonth(day.date, lang)}</span>
                <span>{fmtWeekday(day.date, lang)}</span>
                {day.tithi ? <span>{t(day.tithi)}</span> : null}
              </span>
            </h3>
            <ol className="evs">
              {day.events.map((ev) => (
                <EventRow key={ev.id} ev={ev} />
              ))}
            </ol>
          </li>
        ))}
      </ol>
    </Section>
  );
}
