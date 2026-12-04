import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { PageHead, Row } from "@/components/Ledger";
import { Notes } from "@/components/Notes";
import { CONTACT_EMAIL, pageHead } from "@/lib/meta";
import {
  ADD_TO_GOOGLE_URL,
  EMBED_URL,
  SUBSCRIBE_URL,
  dayLabel,
  loadEvents,
  timeLabel,
  upcoming,
} from "@/lib/events";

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

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

/** The room line, without the street address, for the list. */
const shortLocation = (location: string) => location.split(",")[0]?.trim() ?? "";

function EventsPage() {
  const feed = Route.useLoaderData();
  const events = upcoming(feed.events);

  return (
    <>
      <Nav />
      <main id="main" className="aa-page">
        <PageHead
          title="Events"
          meta={["Times are Eastern", "Updated from our calendar"]}
          lead={
            <>
              Talks, races, demos and fundraisers. The TJ Self-Driving Cars talks run during
              Wednesday 8B in Room 202 at TJHSST and are open to every TJ student. Spring dates stay
              tentative until the club is scheduled in Ion.
            </>
          }
        >
          <div className="flex flex-wrap gap-2">
            <a href={ADD_TO_GOOGLE_URL} className="aa-btn aa-btn--primary" {...ext}>
              Add to Google Calendar
            </a>
            <a href={SUBSCRIBE_URL} className="aa-btn aa-btn--secondary">
              Subscribe (iCal)
            </a>
          </div>
        </PageHead>

        <Row id="upcoming" title="Coming up" meta={[`${events.length} on the calendar`]} topic>
          {events.length > 0 ? (
            <Notes
              items={events.map((event) => ({
                date: event.allDay ? event.start : event.start.slice(0, 10),
                label: dayLabel(event),
                title: event.title,
                body: [timeLabel(event), shortLocation(event.location)].filter(Boolean).join(" · "),
                byline: event.tentative ? "Tentative: waiting on the Ion schedule" : undefined,
              }))}
            />
          ) : (
            <p className="aa-prose">
              Nothing is scheduled right now. Check back soon, or write to{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="aa-link">
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          )}
        </Row>

        <Row id="calendar" title="Calendar view" meta={["Google Calendar"]}>
          <div className="aa-figure__media">
            <iframe
              src={EMBED_URL}
              title="Atlas Autoware events calendar"
              loading="lazy"
              style={{ border: 0, width: "100%", height: 600, display: "block" }}
            />
          </div>
        </Row>

        <Row id="host" title="Bring the car to your event">
          <p className="aa-prose">
            We've brought the car to a school STEAM night and can bring it to yours. Write to{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="aa-link">
              {CONTACT_EMAIL}
            </a>{" "}
            with the date, place and who will be there.
          </p>
        </Row>
      </main>
      <Footer />
    </>
  );
}
