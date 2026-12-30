import { createFileRoute, Link } from "@tanstack/react-router";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { Br, PageTop } from "@/components/PageTop";
import { CONTACT_EMAIL, pageHead } from "@/lib/meta";

export const Route = createFileRoute("/join")({
  head: () =>
    pageHead({
      path: "/join",
      title: "Joining · Atlas Autoware",
      description: "Atlas Autoware is full right now and isn’t taking new members.",
    }),
  component: JoinPage,
});

function JoinPage() {
  return (
    <>
      <Nav />
      <main id="main">
        <PageTop
          title={
            <>
              We’re full
              <Br />
              right now.
            </>
          }
          lead="About 20 TJ students build the car, and we can’t take more people at the moment. When we can, we’ll say so on this page."
        >
          <div className="aa-actions">
            <Link to="/the-car" className="aa-btn">
              See the car
            </Link>
            <Link to="/team" className="aa-link aa-link--strong">
              Meet the team
            </Link>
          </div>
        </PageTop>

        <section className="aa-sec aa-white">
          <div className="aa-wrap aa-grid two">
            <h2 className="aa-head">Questions?</h2>
            <p className="aa-lead">
              Write to{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="aa-link">
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
