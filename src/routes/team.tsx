import { createFileRoute, Link } from "@tanstack/react-router";
import { Decal } from "@/components/Decal";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { PageTop } from "@/components/PageTop";
import { YourName } from "@/components/YourName";
import { CONTACT_EMAIL, pageHead } from "@/lib/meta";
import { JOIN_URL } from "@/lib/site";
import { DECALS, GRADUATED } from "@/lib/team";

export const Route = createFileRoute("/team")({
  head: () =>
    pageHead({
      path: "/team",
      title: "The team: about 20 students, and nobody is paid",
      description:
        "Who builds the car and what each of them does. Any TJHSST student can join, on Wednesdays, 8th period, B block.",
    }),
  component: TeamPage,
});

const TELL_US = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("My name on the team page")}`;

function TeamPage() {
  const size = DECALS.length > 18 ? "s" : DECALS.length > 12 ? "m" : "l";
  return (
    <>
      <Nav />
      <main id="main">
        <PageTop
          className="team"
          title="Driver not included."
          lead="A stock car has its driver’s name over the door. Ours has no door. It has about 20 students, and nobody is paid."
        >
          <ul className="decals" data-size={size}>
            {DECALS.map((d) => (
              <li key={d.name}>
                {d.photo ? (
                  <img src={d.photo} alt={d.name} loading="lazy" className="decals__photo" />
                ) : null}
                <Decal text={d.name} named className="decal--one" />
                <Decal text={d.name.replace(" ", "\n")} named className="decal--two" />
                <p>
                  {d.does}
                  {d.linkedin ? (
                    <>
                      {" "}
                      <a
                        href={d.linkedin}
                        className="aa-link"
                        rel="noopener noreferrer"
                        aria-label={`${d.name} on LinkedIn`}
                      >
                        LinkedIn
                      </a>
                    </>
                  ) : null}
                </p>
              </li>
            ))}
          </ul>
          <p className="aa-lead team__note">
            Not every name is up yet. If yours should be,{" "}
            <a href={TELL_US} className="aa-link">
              tell us
            </a>
            .
          </p>
        </PageTop>

        <section className="aa-sec aa-white">
          <div className="aa-wrap">
            <h2 className="aa-head">Graduated.</h2>
            <div className="aa-grid graduated">
              <ul>
                {GRADUATED.map((n) => (
                  <li key={n} className="aa-name">
                    {n}
                  </li>
                ))}
              </ul>
              <div>
                <p>
                  They started Atlas Autoware in August 2022. Everyone above ends up here
                  eventually.
                </p>
                <p>
                  A three-member student board governs the nonprofit, and the club has a faculty
                  sponsor at TJHSST.{" "}
                  <Link to="/about" className="aa-link">
                    How it fits together
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="aa-red yourname">
          <YourName>
            <p className="aa-lead">Any TJ student can join. Wednesdays, 8th period, B block.</p>
            <a href={JOIN_URL} className="aa-btn" rel="noopener noreferrer">
              Join the team
            </a>
          </YourName>
        </section>
      </main>
      <Footer />
    </>
  );
}
