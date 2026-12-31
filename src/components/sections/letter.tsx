"use client";

import { useInvite } from "@/components/providers/invite";
import { Photo, Section } from "@/components/ui";
import { shlok, ui, verse, wedding } from "@/content/wedding";
import { fmtDate, fmtWeekday } from "@/lib/format";

/** The card itself: invocation, couplet, invitation, couple and date */
export function Letter() {
  const { t, lang } = useInvite();
  const { groom, bride } = wedding.couple;
  const m = wedding.muhurat;
  return (
    <Section id="invitation" className="letter" labelledBy="letter-t">
      <div className="letter-top">
        <div className="letter-ganesh">
          <div className="arch" data-r>
            <div className="arch-in">
              <div data-zoom>
                <Photo
                  name="ganesha"
                  alt={t(ui.ganeshaAlt)}
                  sizes="(max-width: 767px) 70vw, (max-width: 1299px) 36vw, 440px"
                />
              </div>
            </div>
          </div>
          <p className="shlok" lang={lang === "hi" ? "hi" : "sa-Latn"} data-r>
            {shlok[lang].map((line) => (
              <span key={line}>{line} </span>
            ))}
          </p>
        </div>
        <div className="letter-text">
          <ul className="deities" data-r>
            {[ui.ganesh, ui.thakurji, ui.varahi, ui.ashapura].map((d) => (
              <li key={d.en}>{t(d)}</li>
            ))}
          </ul>
          <h2 id="letter-t" data-title>
            {t(ui.parinay)}
          </h2>
          <blockquote className="verse" data-r>
            {verse[lang].map((line) => (
              <span key={line}>{line} </span>
            ))}
          </blockquote>
          <p data-r>{t(ui.letterTo)}</p>
          <p data-r>{t(ui.letterBody)}</p>
        </div>
      </div>

      <div className="pair">
        <div className="pair-one" data-r>
          <p className="pair-elder">{t(groom.grandparents)}</p>
          <h3>
            <small>{t(groom.honorific)}</small> {t(groom.name)}
          </h3>
          <p>
            {t(groom.relation)}: {t(groom.parents)}
          </p>
        </div>
        <p className="pair-and" data-r>
          {t(ui.weds)}
        </p>
        <div className="pair-one" data-r>
          <h3>
            <small>{t(bride.honorific)}</small> {t(bride.name)}
          </h3>
          <p>
            {t(bride.relation)}: {t(bride.parents)}
          </p>
        </div>
      </div>

      <div className="letter-end">
        <p data-r>{t(ui.letterWhen)}</p>
        <p className="letter-date" data-r>
          {fmtWeekday(m.start, lang)}, <span>{fmtDate(m.start, lang)}</span>
        </p>
        <p data-r>
          {t(m.tithi)} {t(ui.letterFixed)}
        </p>
        <p className="letter-close" data-r>
          {t(ui.letterClose)}
        </p>
      </div>
    </Section>
  );
}
