/*
 * The public events list on /events, read live from the "Atlas Autoware Events" Google Calendar
 * (owned by admin@atlasautoware.org, shared publicly with full details). To add, move or cancel
 * an event, change it in Google Calendar; the site picks it up within 15 minutes.
 *
 * The server reads the calendar's public iCal feed, so no key or secret is needed. When the feed
 * cannot be reached, the page shows the last good read, else SNAPSHOT below.
 */

export const CALENDAR_ID =
  "c_78fff639a7167d5625cce26660ab04c2e18cdaf347193d26e4fd41fbc3a53648@group.calendar.google.com";

const ENCODED_ID = encodeURIComponent(CALENDAR_ID);
const TIME_ZONE = "America/New_York";

/** Public iCal feed. Also used for the "Subscribe" link (as webcal://). */
export const ICS_URL = `https://calendar.google.com/calendar/ical/${ENCODED_ID}/public/basic.ics`;
export const SUBSCRIBE_URL = ICS_URL.replace(/^https:/, "webcal:");
/** Adds the calendar to the visitor's own Google Calendar. */
export const ADD_TO_GOOGLE_URL = `https://calendar.google.com/calendar/render?cid=${ENCODED_ID}`;
/** Google's own month view, used in the iframe on the page. */
export const EMBED_URL =
  `https://calendar.google.com/calendar/embed?src=${ENCODED_ID}` +
  `&ctz=${encodeURIComponent(TIME_ZONE)}&mode=MONTH&showPrint=0&showCalendars=0&showTz=0&showTitle=0`;

const CACHE_MS = 15 * 60 * 1000;
const TENTATIVE_PREFIX = /^tentative:\s*/i;

export type CalendarEvent = {
  /** ISO start: a date ("2027-01-06") for all-day events, else a UTC instant. */
  start: string;
  /** ISO end, same form as start (exclusive for all-day events). */
  end: string;
  allDay: boolean;
  title: string;
  location: string;
  description: string;
  tentative: boolean;
};

export type EventsFeed = {
  events: CalendarEvent[];
  /** When the feed was read, ISO; "snapshot" for the built-in fallback. */
  fetchedAt: string;
  live: boolean;
};

const ROOM = "TJHSST Room 202 (Computer Systems Lab), 6560 Braddock Rd, Alexandria, VA 22312";
const TALK = "TJ Self-Driving Cars, Wednesday 8B. Open to all TJ students; sign up on Ion.";
const SPRING =
  "TJ Self-Driving Cars, Wednesday 8B. Tentative until the club is scheduled in Ion. Open to all TJ students.";

/** 8B talks run 3:20 to 4:00 PM Eastern, which is 20:20 to 21:00 UTC in winter. */
const talk = (day: string, title: string, tentative = false): CalendarEvent => ({
  start: `${day}T20:20:00Z`,
  end: `${day}T21:00:00Z`,
  allDay: false,
  title,
  location: ROOM,
  description: tentative ? SPRING : TALK,
  tentative,
});

/** The calendar as loaded on 4 Dec 2026; shown when the live feed is unavailable. */
export const SNAPSHOT: EventsFeed = {
  events: [
    talk("2026-12-09", "8B talk: Teaching a Car to Drive"),
    talk("2026-12-16", "8B talk: Before You Build (safety)"),
    talk("2027-01-06", "8B talk: Git and Working as a Team", true),
    talk("2027-01-13", "8B talk: CAD and 3D Printing", true),
    talk("2027-01-20", "8B talk: How Our Circuit Boards Work", true),
    talk("2027-01-27", "8B talk: Cameras and Object Detection", true),
    talk("2027-02-03", "8B talk: Simulators and Testing", true),
    talk("2027-02-10", "8B talk: Building Car 1 v2", true),
    talk("2027-02-17", "8B talk: Overtaking and Race Strategy", true),
    talk("2027-02-24", "8B talk: Reading a Research Paper", true),
  ],
  fetchedAt: "2026-12-04T15:00:00Z",
  live: false,
};

/* ---------- iCal text → events (pure, unit-testable) ---------- */

const unescapeText = (s: string) =>
  s
    .replace(/\\n/gi, "\n")
    .replace(/\\([,;\\])/g, "$1")
    .trim();

/** Offset of a time zone from UTC at a given instant, in minutes (e.g. -300 for EST). */
function zoneOffsetMinutes(utcMs: number, timeZone: string): number {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).formatToParts(new Date(utcMs));
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value ?? 0);
  const asUtc = Date.UTC(get("year"), get("month") - 1, get("day"), get("hour"), get("minute"));
  return Math.round((asUtc - utcMs) / 60000);
}

/** One DTSTART/DTEND value → { iso, allDay }, or null if it cannot be read. */
function parseIcsDate(params: string, value: string): { iso: string; allDay: boolean } | null {
  if (/VALUE=DATE(?!-)/i.test(params) || /^\d{8}$/.test(value)) {
    const m = /^(\d{4})(\d{2})(\d{2})$/.exec(value);
    return m ? { iso: `${m[1]}-${m[2]}-${m[3]}`, allDay: true } : null;
  }
  const m = /^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})(Z?)$/.exec(value);
  if (!m) return null;
  const [, y, mo, d, h, mi, s, z] = m;
  const wall = Date.UTC(+y, +mo - 1, +d, +h, +mi, +s);
  if (z) return { iso: new Date(wall).toISOString(), allDay: false };
  // Local wall time in the TZID's zone (falls back to Eastern).
  const tz = /TZID=([^;:]+)/i.exec(params)?.[1] ?? TIME_ZONE;
  let utc = wall - zoneOffsetMinutes(wall, tz) * 60000;
  utc = wall - zoneOffsetMinutes(utc, tz) * 60000;
  return { iso: new Date(utc).toISOString(), allDay: false };
}

export function parseIcs(text: string): CalendarEvent[] {
  // Unfold continuation lines (RFC 5545 §3.1).
  const lines = text
    .replace(/\r\n/g, "\n")
    .replace(/\n[ \t]/g, "")
    .split("\n");
  const events: CalendarEvent[] = [];
  let cur: Record<string, { params: string; value: string }> | null = null;
  for (const line of lines) {
    if (line === "BEGIN:VEVENT") {
      cur = {};
      continue;
    }
    if (line === "END:VEVENT") {
      if (cur) {
        const start = cur.DTSTART && parseIcsDate(cur.DTSTART.params, cur.DTSTART.value);
        const end = cur.DTEND && parseIcsDate(cur.DTEND.params, cur.DTEND.value);
        const rawTitle = unescapeText(cur.SUMMARY?.value ?? "");
        const cancelled = /CANCELLED/i.test(cur.STATUS?.value ?? "");
        if (start && rawTitle && !cancelled) {
          events.push({
            start: start.iso,
            end: end?.iso ?? start.iso,
            allDay: start.allDay,
            title: rawTitle.replace(TENTATIVE_PREFIX, ""),
            location: unescapeText(cur.LOCATION?.value ?? ""),
            description: unescapeText(cur.DESCRIPTION?.value ?? ""),
            tentative:
              TENTATIVE_PREFIX.test(rawTitle) || /TENTATIVE/i.test(cur.STATUS?.value ?? ""),
          });
        }
      }
      cur = null;
      continue;
    }
    if (!cur) continue;
    const colon = line.indexOf(":");
    if (colon < 0) continue;
    const [name, ...rest] = line.slice(0, colon).split(";");
    cur[name.toUpperCase()] = { params: rest.join(";"), value: line.slice(colon + 1) };
  }
  return events.sort((a, b) => a.start.localeCompare(b.start));
}

/** Events that haven't ended yet, soonest first. */
export function upcoming(events: CalendarEvent[], now = new Date()): CalendarEvent[] {
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: TIME_ZONE }).format(now);
  return events.filter((e) => (e.allDay ? e.end > today : new Date(e.end) > now));
}

/* ---------- Feed fetch with a 15-minute memory cache ---------- */

let cached: { at: number; value: EventsFeed } | undefined;
let inflight: Promise<EventsFeed> | undefined;

export async function loadEvents(): Promise<EventsFeed> {
  if (cached && Date.now() - cached.at < CACHE_MS) return cached.value;
  if (!inflight) {
    inflight = (async () => {
      try {
        const res = await fetch(ICS_URL, { headers: { Accept: "text/calendar" } });
        if (!res.ok) throw new Error(`calendar feed ${res.status}`);
        const text = await res.text();
        if (!text.includes("BEGIN:VCALENDAR")) throw new Error("calendar feed is not iCal");
        const value: EventsFeed = {
          events: parseIcs(text),
          fetchedAt: new Date().toISOString(),
          live: true,
        };
        cached = { at: Date.now(), value };
        return value;
      } catch (error) {
        console.error("events: calendar read failed", error);
        if (cached) cached.at = Date.now() - CACHE_MS + 60_000;
        return cached?.value ?? SNAPSHOT;
      } finally {
        inflight = undefined;
      }
    })();
  }
  return inflight;
}

/* ---------- Formatting shared by the page ---------- */

const timeFmt = new Intl.DateTimeFormat("en-US", {
  timeZone: TIME_ZONE,
  hour: "numeric",
  minute: "2-digit",
});

/** Midday UTC keeps an all-day event on its own date in every US time zone. */
const instant = (event: CalendarEvent) =>
  event.allDay ? new Date(`${event.start}T17:00:00Z`) : new Date(event.start);

const part = (event: CalendarEvent, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-US", { timeZone: TIME_ZONE, ...options }).format(instant(event));

/** "January 6", plus the year only when it isn't the current one or the next few months. */
export function shortDay(event: CalendarEvent, now = new Date()): string {
  const far = instant(event).getTime() - now.getTime() > 300 * 24 * 3600 * 1000;
  return part(event, { month: "long", day: "numeric", ...(far ? { year: "numeric" } : {}) });
}

/** ["Wednesday", "January 6"] */
export function longDay(event: CalendarEvent, now = new Date()): [string, string] {
  return [part(event, { weekday: "long" }), shortDay(event, now)];
}

/** The title without the "8B talk:" the calendar uses to tell events apart. */
export const plainTitle = (event: CalendarEvent) => event.title.replace(/^8B talk:\s*/i, "");

/** "3:20 to 4:00 PM", or "All day". The page says once that times are Eastern. */
export function timeLabel(event: CalendarEvent): string {
  if (event.allDay) return "All day";
  const start = timeFmt.format(new Date(event.start));
  const end = timeFmt.format(new Date(event.end));
  const sameHalf = start.slice(-2) === end.slice(-2);
  return `${sameHalf ? start.slice(0, -3) : start} to ${end}`;
}
