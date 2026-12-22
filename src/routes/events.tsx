import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Br, PageTop } from "@/components/PageTop";
import { CONTACT_EMAIL, pageHead } from "@/lib/meta";
import { slidesFor, slidesUrl, TALKS } from "@/lib/talks";
import {
  ADD_TO_GOOGLE_URL,
  EMBED_URL,
  SUBSCRIBE_URL,
  loadEvents,
  longDay,
  plainTitle,
  shortDay,
  timeLabel,
  upcoming,
  type CalendarEvent,
} from "@/lib/events";
import { EXT } from "@/lib/site";

const covers = import.meta.glob("/src/assets/talks/*.webp", {
  eager: true,
  import: "default",
}) as Record<string, string>;

/** Reads the public Google Calendar feed on the server; never throws (falls back to the snapshot). */
const getEvents = createServerFn({ method: "GET" }).handler(() => loadEvents());

export const Route = createFileRoute("/events")({
  head: () =>
    pageHead({
      path: "/events",
      title: "Events · Atlas Autoware",
      description:
        "Upcoming Atlas Autoware and TJ Self-Driving Cars events: Wednesday 8B talks at TJHSST, competitions, demos and fundraisers.",
    }),
  loader: () => getEvents(),
  staleTime: 5 * 60 * 1000,
  component: EventsPage,
});

/** The room, without the street address or the lab's full name. */
const place = (location: string) =>
  (location.split(",")[0] ?? "").replace(/\s*\([^)]*\)/g, "").trim();

function NextUp({ event }: { event: CalendarEvent }) {
  const [day, date] = longDay(event);
  return (
    <PageTop
      className="evt"
      title={
        <>
          Next: {day},
          <Br />
          <span className="nowrap">{date}.</span>
        </>
      }
      lead={
        <>
          {plainTitle(event)}. {timeLabel(event)}
          {event.location ? `, ${place(event.location)}` : ""}.
          {/8B/.test(event.description + event.title) ? " Open to every TJ student." : ""}
          {event.tentative ? " Tentative until the club is scheduled in Ion." : ""}
        </>
      }
    >
      <CalendarLinks slides={slidesFor(event)} />
    </PageTop>
  );
}

function CalendarLinks({ slides }: { slides?: string | undefined }) {
  return (
    <div className="aa-actions">
      <a href={ADD_TO_GOOGLE_URL} className="aa-btn" {...EXT}>
        Add our calendar to yours
      </a>
      <a href={SUBSCRIBE_URL} className="aa-link aa-link--strong">
        Subscribe with iCal
      </a>
      {slides ? (
        <a href={slides} className="aa-link aa-link--strong" {...EXT}>
          See the slides
        </a>
      ) : null}
    </div>
  );
}

/** Google's month view is heavy and sets its own cookies, so it only loads when asked for. */
function Month() {
  const [open, setOpen] = useState(false);
  return (
    <div className="month">
      {open ? (
        <iframe src={EMBED_URL} title="Atlas Autoware events calendar" />
      ) : (
        <button type="button" className="aa-btn" onClick={() => setOpen(true)}>
          Show the month view
        </button>
      )}
    </div>
  );
}

/** "3:20 to 4:00 PM, TJHSST Room 202" */
const when = (event: CalendarEvent) =>
  [timeLabel(event), place(event.location)].filter(Boolean).join(", ");

function SlidesLink({ url, title }: { url: string; title: string }) {
  return (
    <a href={url} className="aa-link" {...EXT}>
      Slides<span className="sr-only"> for {title}</span>
    </a>
  );
}

function EventsPage() {
  const feed = Route.useLoaderData();
  const [next, ...rest] = upcoming(feed.events);
  // When every row has the same time and place, say it once above the list.
  const same =
    rest.length > 1 &&
    rest.every((e) => when(e) === when(rest[0]) && e.tentative === rest[0].tentative);

  return (
    <>
      <Nav />
      <main id="main">
        {next ? (
          <NextUp event={next} />
        ) : (
          <PageTop
            title={
              <>
                Nothing on
                <Br />
                the calendar.
              </>
            }
            lead={
              <>
                Check back soon, or write to{" "}
                <a href={`mailto:${CONTACT_EMAIL}`} className="aa-link">
                  {CONTACT_EMAIL}
                </a>
                .
              </>
            }
          >
            <CalendarLinks />
          </PageTop>
        )}

        <section id="upcoming" className="aa-white dates">
          <div className="aa-wrap">
            {rest.length ? (
              <>
                <h2 className="aa-title">After that</h2>
                {same ? (
                  <p className="dates__same">
                    All {when(rest[0])}.
                    {rest[0].tentative ? " Tentative until the club is scheduled in Ion." : ""}
                  </p>
                ) : null}
                <ol className="aa-rows">
                  {rest.map((event) => (
                    <li key={event.start + event.title} className="aa-grid">
                      <time dateTime={event.start.slice(0, 10)} className="aa-title">
                        {shortDay(event)}
                      </time>
                      <h3 className="aa-lead">{plainTitle(event)}</h3>
                      {!same || slidesFor(event) ? (
                        <p className="aa-grey">
                          {same ? null : `${when(event)}.${event.tentative ? " Tentative." : ""} `}
                          {slidesFor(event) ? (
                            <SlidesLink
                              url={slidesFor(event) as string}
                              title={plainTitle(event)}
                            />
                          ) : null}
                        </p>
                      ) : null}
                    </li>
                  ))}
                </ol>
              </>
            ) : null}
            <p className="aa-small aa-grey dates__note">
              Times are Eastern. This list updates itself from our calendar.
            </p>
            <Month />
          </div>
        </section>

        {TALKS.length ? (
          <section id="slides" className="aa-sec aa-white aa-sec--tight">
            <div className="aa-wrap">
              <h2 className="aa-head">All the slides.</h2>
              <p className="aa-lead slides__lead">
                One deck for every talk this school year. Spring dates can still move. Use them for
                your own club if they help.
              </p>
              <ul className="slides">
                {TALKS.map((t) => (
                  <li key={t.n}>
                    <a href={slidesUrl(t)} {...EXT}>
                      <img
                        src={covers[`/src/assets/talks/${t.n}.webp`]}
                        alt=""
                        width={800}
                        height={450}
                        loading="lazy"
                        decoding="async"
                      />
                      <span>{t.cover ?? t.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className="dates__note">The covers are renders.</p>
            </div>
          </section>
        ) : null}

        <section id="host" className="aa-sec aa-red">
          <div className="aa-wrap stack stack--right">
            <h2 className="aa-head">
              Want the car
              <Br />
              at your event?
            </h2>
            <p className="aa-lead">
              We’ve brought the car to a school STEAM night and can bring it to yours. Write to{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="aa-link">
                {CONTACT_EMAIL}
              </a>{" "}
              with the date, place and who will be there.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
