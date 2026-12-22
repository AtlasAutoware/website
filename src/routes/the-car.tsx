import { createFileRoute, Link } from "@tanstack/react-router";
import type { CSSProperties } from "react";
import { EyesVideo } from "@/components/EyesVideo";
import { Footer } from "@/components/Footer";
import { Lidar } from "@/components/Lidar";
import { Nav } from "@/components/Nav";
import { Br } from "@/components/PageTop";
import { pageHead } from "@/lib/meta";
import rearL from "@/assets/car/rear-l.webp";
import rearS from "@/assets/car/rear-s.webp";
import sideL from "@/assets/car/side-l.webp";
import sideS from "@/assets/car/side-s.webp";

export const Route = createFileRoute("/the-car")({
  head: () =>
    pageHead({
      path: "/the-car",
      title: "The car: a 1/10-scale truck that is learning to drive itself",
      description:
        "What the car is made of, what its lidar sees, how its driving software scores in simulation, and how it has raced.",
    }),
  component: TheCarPage,
});

// The steering servo's model is left out until it is confirmed.
const PARTS: [string, string][] = [
  ["Chassis", "Traxxas Slash, 1/10; wheelbase 0.33 m"],
  ["Motor", "Castle Creations 1415, 2400 Kv, sensored"],
  ["Controller", "Flipsky FSESC 6.7 Pro (VESC 6.06)"],
  ["Steering", "Servo, up to 0.36 rad"],
  ["Computer", "NVIDIA Jetson Orin Nano Super, 25 W; JetPack 7.2.1, ROS 2 Jazzy"],
  ["Lidar", "Slamtec RPLIDAR C1: 360°, 10 Hz, 720 bins"],
  ["Camera", "Luxonis OAK-D Pro: RGB stream, 200 Hz IMU"],
  ["Power", "4S 9000 mAh LiPo; UGREEN 20,000 mAh bank for the computer"],
  ["Wireless", "Its own “AtlasCar” hotspot since October 5, 2026"],
];

/** Share of simulated runs that succeeded, from the September 2026 paper and the October re-run. */
const SCORES = [
  { label: "As first tested", value: 0, text: "0%" },
  { label: "Outputs in the right order", value: 10.2, text: "10.2%" },
  { label: "Shown a point two meters ahead on the route", value: 88, text: "88%" },
  { label: "October 5, 2026", value: 92, text: "92.0%" },
];

// Where the two axles sit in the side picture, as shares of its width, and the 12-inch ruler
// between them. The wheelbase is 0.33 m, which is 12.99 inches.
const AXLE_REAR = 0.28;
const AXLE_FRONT = 0.72;

function TheCarPage() {
  return (
    <>
      <Nav />
      <main id="main">
        <header className="cartop aa-red">
          <div className="aa-wrap">
            <h1 className="aa-display">
              A truck with a
              <Br />
              computer on top.
            </h1>
            <p className="aa-lead aa-top__lead">
              Underneath is a Traxxas Slash, a 1/10-scale radio-control truck. The plywood and
              everything on it, we added.
            </p>
          </div>
          <img
            className="cartop__pic"
            src={rearS}
            srcSet={`${rearS} 1200w, ${rearL} 2400w`}
            sizes="(max-width: 899px) 150vw, 84vw"
            width={2400}
            height={1400}
            fetchPriority="high"
            decoding="async"
            alt="Render of the car from behind and to the right: the rear cage, the plywood deck, the computer and the motor controller with their wires, and the lidar and camera at the nose."
          />
          <p className="aa-wrap aa-small aa-render cartop__note">Render.</p>
        </header>

        <EyesVideo />

        <Lidar>
          <h2 className="aa-head">
            It sees
            <Br />
            in circles.
          </h2>
          <p className="aa-lead">
            The lidar on top spins ten times a second. Every turn gives the car 720 distances. This
            one is slowed down ten times so you can watch.
          </p>
          <p className="aa-lead">Move the cone. Whatever is behind it, the car can’t see.</p>
        </Lidar>

        <section className="aa-sec aa-white">
          <div className="aa-wrap">
            <h2 className="aa-head">It used to score zero.</h2>
            <p className="aa-lead score__lead">
              When we first checked the driving software properly, it finished none of its simulated
              runs. Its outputs were in the wrong order. This is how it went from there.
            </p>
            <table className="score">
              <caption className="aa-small">
                Share of simulated runs that succeeded. All of these are simulations. The software
                has about 1.46 million parameters.
              </caption>
              <thead className="sr-only">
                <tr>
                  <th scope="col">Version</th>
                  <th scope="col">Runs that succeeded</th>
                </tr>
              </thead>
              <tbody>
                {SCORES.map((s, i) => (
                  <tr key={s.label}>
                    <th scope="row">{s.label}</th>
                    <td>
                      <i
                        aria-hidden="true"
                        className={i === SCORES.length - 1 ? "is-last" : undefined}
                        style={{ "--v": s.value } as CSSProperties}
                      />
                      <span>{s.text}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="score__paper">
              The paper:{" "}
              <cite>
                AtlasAutoware: Real-Time On-Vehicle Neural Network Inference for Autonomous
                1/10-Scale Racing
              </cite>
              , Eshan Iyer, TJHSST Computer Systems Research Lab, September 23, 2026.
            </p>
          </div>
        </section>

        <section className="size aa-red">
          <div className="aa-wrap">
            <h2 className="aa-head">A ruler and an inch.</h2>
            <p className="aa-lead">
              That’s the distance between the axles: 13 inches, or 0.33 meters.
            </p>
          </div>
          <div className="size__pic">
            <img
              src={sideS}
              srcSet={`${sideS} 1200w, ${sideL} 2400w`}
              sizes="(max-width: 899px) 140vw, 84vw"
              width={2400}
              height={1000}
              loading="lazy"
              decoding="async"
              alt="Render of the car from its right side, nose to the right."
            />
            <div
              className="size__rule"
              style={{ left: `${AXLE_REAR * 100}%`, width: `${(AXLE_FRONT - AXLE_REAR) * 100}%` }}
              role="img"
              aria-label="A 12-inch ruler from the rear axle, with one more inch marked to reach the front axle."
            >
              <span className="size__ticks" />
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((n) => (
                <b key={n} style={{ left: `${(n / 12.99) * 100}%` }}>
                  {n}
                </b>
              ))}
              <i />
              <em>the inch</em>
            </div>
          </div>
          <p className="aa-wrap aa-small aa-render">Render.</p>
        </section>

        <section className="aa-sec aa-white">
          <div className="aa-wrap aa-grid two">
            <h2 className="aa-head">
              The full
              <Br />
              list.
            </h2>
            <div className="list">
              <table className="aa-table">
                <tbody>
                  {PARTS.map(([k, v]) => (
                    <tr key={k}>
                      <th scope="row">{k}</th>
                      <td>{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="aa-sec aa-red">
          <div className="aa-wrap stack">
            <h2 className="aa-head">
              Two competitions
              <Br />
              so far.
            </h2>
            {/* Wording verified by the team (Oct 2026): keep the two results exact. */}
            <p className="aa-lead">8th at the virtual IGVC in 2022, against college teams.</p>
            <p className="aa-lead">
              IEEE IV 2026 in Detroit: a hardware failure stopped the car before the finish, our
              first DNF.
            </p>
            <p className="aa-lead">The next one is in spring 2027.</p>
            <div className="aa-actions">
              <Link to="/donate" className="aa-btn">
                Help us get there
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
