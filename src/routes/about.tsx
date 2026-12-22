import { createFileRoute, Link } from "@tanstack/react-router";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { OrgChart } from "@/components/OrgChart";
import { Br, PageTop } from "@/components/PageTop";
import { CONTACT_EMAIL, pageHead } from "@/lib/meta";
import { EXT, GITHUB_URL, JOIN_URL, LINKEDIN_URL, PHONE, PHONE_HREF, PRESIDENT } from "@/lib/site";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead({
      path: "/about",
      title: "About Atlas Autoware",
      description:
        "Who runs it, how it connects to TJHSST, what has happened so far and how to join.",
    }),
  component: AboutPage,
});

const SO_FAR = [
  {
    date: "2022-08-05",
    label: "August 2022",
    text: "Manav Gagvani and Adi Desai start Atlas Autoware. The IRS grants its nonprofit status the same month.",
  },
  // Wording verified by the team (Oct 2026): keep it exact.
  { date: "2022", label: "2022", text: "8th at IGVC. Against college teams." },
  { date: "2024", label: "2024", text: "The car follows a hallway wall." },
  // Wording verified by the team (Oct 2026): keep the sentence exact.
  {
    date: "2026-06-22",
    label: "June 2026",
    text: "IEEE IV 2026 in Detroit. A hardware failure stopped the car before the finish, our first DNF.",
  },
  {
    date: "2026-07",
    label: "Summer 2026",
    text: "We rebuild the car around a new motor controller and a sensored motor.",
  },
  {
    date: "2026-09-23",
    label: "September 2026",
    text: "Eshan Iyer finishes the research paper on running neural networks on the car.",
  },
  {
    date: "2026-10-22",
    label: "October 2026",
    text: "American Legion Post 28 gives $2,060 for the circuit boards.",
  },
  { date: "2027", label: "Spring 2027", text: "Our next competition." },
];

function AboutPage() {
  return (
    <>
      <Nav />
      <main id="main">
        <PageTop
          title={
            <>
              About 20 students,
              <Br />
              one car.
            </>
          }
          lead="Atlas Autoware is a student-run 501(c)(3) nonprofit in Fairfax, Virginia. We work through the Computer Systems Research Lab and the TJ Self-Driving Cars club at Thomas Jefferson High School for Science and Technology. No one is paid."
        />

        <section className="aa-sec aa-white">
          <div className="aa-wrap">
            <h2 className="aa-head">How it fits together.</h2>
            <OrgChart />
            <div className="aa-grid org__text">
              <p>
                A three-member student board governs the nonprofit. {PRESIDENT} is president of both
                Atlas Autoware and the TJ Self-Driving Cars club, which has a faculty sponsor at
                TJHSST.
              </p>
              <p>
                The club is open to any TJHSST student. There is no permanent loop track at school
                yet, so we plan our track work at a George Mason University lab.
              </p>
            </div>
          </div>
        </section>

        <section className="aa-sec aa-white aa-sec--tight">
          <div className="aa-wrap">
            <h2 className="aa-head">So far.</h2>
            <ol className="aa-rows sofar">
              {SO_FAR.map((s) => (
                <li key={s.label + s.date} className="aa-grid">
                  <time dateTime={s.date} className="aa-title">
                    {s.label}
                  </time>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="aa-sec aa-red">
          <div className="aa-wrap stack">
            <h2 className="aa-head">
              Any TJ student
              <Br />
              can join.
            </h2>
            <p className="aa-lead">
              Wednesdays, 8th period, B block. Nobody is paid, and older members teach newer ones.
              You’d work with KiCad, ROS 2, Python and C++, a soldering station and a 3D printer.
            </p>
            <div className="aa-actions">
              <a href={JOIN_URL} className="aa-btn" rel="noopener noreferrer">
                Join the team
              </a>
            </div>
          </div>
        </section>

        <section className="aa-sec aa-white">
          <div className="aa-wrap">
            <h2 className="aa-head">The paperwork.</h2>
            <dl className="papers">
              <div>
                <dt>Legal name</dt>
                <dd>AtlasAutoware. We go by Atlas Autoware.</dd>
              </div>
              <div>
                <dt>EIN</dt>
                <dd>88-3747265</dd>
              </div>
              <div>
                <dt>Formed</dt>
                <dd>Virginia nonstock corporation, August 5, 2022.</dd>
              </div>
              <div>
                <dt>Tax status</dt>
                <dd>
                  501(c)(3) public charity under 509(a)(2). IRS determination letter dated August
                  26, 2022; listed in IRS Pub 78.
                </dd>
              </div>
              <div>
                <dt>Filings</dt>
                <dd>Fiscal year July to June. Files Form 990-N.</dd>
              </div>
              <div>
                <dt>PayPal Giving Fund</dt>
                <dd>
                  Listed as a{" "}
                  <a
                    href="https://www.paypal.com/fundraiser/charity/4692391"
                    className="aa-link"
                    {...EXT}
                  >
                    confirmed charity
                  </a>
                  .
                </dd>
              </div>
              <div>
                <dt>On request</dt>
                <dd>W-9 and receipts.</dd>
              </div>
              <div>
                <dt>Policies</dt>
                <dd>
                  <Link to="/nondiscrimination" className="aa-link">
                    Non-discrimination
                  </Link>
                  , which applies to every member and program, and{" "}
                  <Link to="/reserves" className="aa-link">
                    reserves
                  </Link>
                  .
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="aa-sec aa-white aa-sec--tight">
          <div className="aa-wrap aa-grid two">
            <h2 className="aa-head">Write to us.</h2>
            <div className="aa-lead">
              <p>
                <a href={`mailto:${CONTACT_EMAIL}`} className="aa-link">
                  {CONTACT_EMAIL}
                </a>
                <br />
                <a href={PHONE_HREF} className="aa-link">
                  {PHONE}
                </a>
              </p>
              <address>
                3920 Green Look Court
                <br />
                Fairfax, VA 22033-2725
              </address>
              <p>
                <a href={GITHUB_URL} className="aa-link" rel="noopener noreferrer">
                  GitHub
                </a>
                <br />
                <a href={LINKEDIN_URL} className="aa-link" rel="noopener noreferrer">
                  LinkedIn
                </a>
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
