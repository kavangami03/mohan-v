import type { Venue, WeddingEvent } from "@/content/wedding";

export type Lang = "en" | "hi";

const MONTHS = {
  en: [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ],
  hi: [
    "जनवरी",
    "फ़रवरी",
    "मार्च",
    "अप्रैल",
    "मई",
    "जून",
    "जुलाई",
    "अगस्त",
    "सितंबर",
    "अक्टूबर",
    "नवंबर",
    "दिसंबर",
  ],
};
const DAYS = {
  en: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  hi: ["रविवार", "सोमवार", "मंगलवार", "बुधवार", "गुरुवार", "शुक्रवार", "शनिवार"],
};

/** Plain string parsing: no time zones involved, so server and browser always agree */
function parts(iso: string) {
  const [date, time = "00:00"] = iso.split("T");
  const [y, m, d] = date.split("-").map(Number);
  const [h, min] = time.split(":").map(Number);
  return { y, m, d, h, min, dow: new Date(Date.UTC(y, m - 1, d)).getUTCDay() };
}

/** Numbers stay in Latin digits in both languages, as printed on the card */
export function fmtDate(iso: string, lang: Lang) {
  const p = parts(iso);
  return `${p.d} ${MONTHS[lang][p.m - 1]} ${p.y}`;
}
export const fmtDayNumber = (iso: string) => parts(iso).d;
export const fmtMonth = (iso: string, lang: Lang) => {
  const p = parts(iso);
  return `${MONTHS[lang][p.m - 1]} ${p.y}`;
};
export const fmtWeekday = (iso: string, lang: Lang) => DAYS[lang][parts(iso).dow];

/** `bare` drops the Hindi part of the day, for the end of a range: "सायं 7:00 बजे से 10:00 बजे तक" */
export function fmtTime(iso: string, lang: Lang, bare = false) {
  const { h, min } = parts(iso);
  const clock = `${h % 12 || 12}:${String(min).padStart(2, "0")}`;
  if (lang === "en") return `${clock} ${h < 12 ? "AM" : "PM"}`;
  const part = h < 4 ? "रात्रि" : h < 12 ? "प्रातः" : h < 16 ? "दोपहर" : h < 20 ? "सायं" : "रात्रि";
  return `${bare ? "" : `${part} `}${clock} बजे`;
}

/** 9725593652 → 97255 93652 */
export const fmtPhone = (phone: string) => `${phone.slice(0, 5)} ${phone.slice(5)}`;

export const mapsLink = (v: Pick<Venue, "mapsUrl" | "mapsQuery">) =>
  v.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(v.mapsQuery)}`;

/** "Add to Google Calendar" link in India time */
export function calendarLink(ev: WeddingEvent, title: string, place?: string) {
  const stamp = (iso: string) => iso.replace(/[-:]/g, "") + "00";
  const end = ev.end ?? addHours(ev.start, 2);
  const q = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates: `${stamp(ev.start)}/${stamp(end)}`,
    ctz: "Asia/Kolkata",
  });
  if (place) q.set("location", place);
  return `https://calendar.google.com/calendar/render?${q}`;
}
function addHours(iso: string, hours: number) {
  const p = parts(iso);
  return new Date(Date.UTC(p.y, p.m - 1, p.d, p.h + hours, p.min)).toISOString().slice(0, 16);
}
