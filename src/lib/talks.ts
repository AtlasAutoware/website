import type { CalendarEvent } from "./events";

/**
 * The slides for the club's Wednesday 8B talks. They are Google Slides that anyone with the link
 * can view. `date` ties a deck to its event in the calendar; leave it out until the talk has one.
 */
export type Talk = { title: string; slides: string; date?: string };

export const TALKS: Talk[] = [];

/** The deck for an event, matched by its date in Fairfax. */
export function slidesFor(event: CalendarEvent): string | undefined {
  const day = event.allDay
    ? event.start
    : new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York" }).format(
        new Date(event.start),
      );
  return TALKS.find((t) => t.date === day)?.slides;
}
