import { createFileRoute, Link } from "@tanstack/react-router";
import { Compare } from "@/components/Compare";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { Br, PageTop } from "@/components/PageTop";
import { pageHead } from "@/lib/meta";
import { POST28 } from "@/lib/post28";
import { EXT } from "@/lib/site";
import boardL from "@/assets/car/board-l.webp";
import boardS from "@/assets/car/board-s.webp";
import nowL from "@/assets/car/now-l.webp";
import nowS from "@/assets/car/now-s.webp";
import nextL from "@/assets/car/next-l.webp";
import nextS from "@/assets/car/next-s.webp";
import infantry29Patch from "@/assets/sponsors/29th-infantry-division.svg";

export const Route = createFileRoute("/car-v2")({
  head: () =>
    pageHead({
      path: "/car-v2",
      title: "The rebuild: one car, one circuit board we designed",
      description:
        "What the car turns into next: a new top half, one circuit board that students solder by hand, and a stop button with no code in it.",
    }),
  component: RebuildPage,
});

// From the design files, November 2026.
const PARTS: [string, string][] = [
  ["Chassis", "Traxxas Slash 4x4"],
  ["Motor", "Holmes Hobbies Puller Pro 540, 2200 kV"],
  ["Servo", "INJORA INJS235"],
  ["Motor controller", "Flipsky FSESC, running VESC firmware"],
  ["Computer", "Jetson Orin Nano on NVIDIA’s developer-kit carrier"],
  ["Lidar and camera", "Slamtec RPLIDAR C1 and Luxonis OAK-D Pro, moved over from today’s car"],
  ["Battery", "One 4S LiPo behind a smart BMS and a 100 A fuse"],
  ["Printed parts", "PETG-CF, printed on a Bambu Lab P1S"],
];

function RebuildPage() {
  return (
    <>
      <Nav />
      <main id="main">
        <PageTop
          title={
            <>
              One car,
              <Br />
              take two.
            </>
          }
          lead="We’re rebuilding the car around one circuit board that we designed and students solder by hand. Our drawings call it car 1 v2. There is still only one car."
        />

        <section className="turn aa-red">
          <Compare
            className="turn__cmp"
            start={52}
            width={1400}
            height={900}
            label="Compare the car today with the rebuild"
            sizes="(max-width: 899px) 132vw, 1240px"
            a={{
              small: nowS,
              large: nowL,
              alt: "Render of today’s car, with the lidar and camera drawn in: a birch plywood deck with the electronics and wiring in the open.",
            }}
            b={{
              small: nextS,
              large: nextL,
              alt: "Render of the rebuild from the same angle: a black printed deck with side pods, a cover over the computer, the lidar low in the nose and the camera on an arch above it.",
            }}
          />
          <p className="aa-wrap aa-small turn__note">
            Left: today’s car, with the lidar and camera drawn in. Right: the rebuild, from our
            design files, without its battery and cables. Both are renders.
          </p>
        </section>

        <section className="pcb aa-red">
          <div className="aa-wrap pcb__in">
            <div>
              <h2 className="aa-head">One board.</h2>
              <p className="aa-lead">
                It switches the motor’s power and feeds the computer, the sensors and the steering
                from one battery. 130 by 84 millimeters, four layers, soldered by hand.
              </p>
            </div>
            <img
              src={boardS}
              srcSet={`${boardS} 900w, ${boardL} 1800w`}
              sizes="(max-width: 899px) 120vw, 66vw"
              width={1800}
              height={1184}
              loading="lazy"
              decoding="async"
              alt="Render of the power board at an angle: a dark green board with three blue capacitors and a row of upright transistors along the back, a long two-row header along the front, and smaller parts and connectors across the rest."
            />
          </div>
          <p className="aa-wrap aa-small aa-render">Render, from our board files.</p>
        </section>

        <section className="aa-sec aa-white">
          <div className="aa-wrap stack stack--right">
            <h2 className="aa-head">
              The stop button
              <Br />
              has no code in it.
            </h2>
            <p className="aa-lead">
              Hit it and a hardware circuit cuts power to the motor. There is no firmware in the
              path, so a crashed program can’t get in the way.
            </p>
          </div>
        </section>

        <section className="aa-sec aa-white aa-sec--tight">
          <div className="aa-wrap aa-grid two">
            <h2 className="aa-head">
              What goes
              <Br />
              on it.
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
              <p className="list__more">
                The SICK TiM561 lidar that SICK donated and the LUCID Triton camera that LUCID
                Vision Labs donated are kept for a later upgrade. Their mounts use the same holes,
                so they can be swapped in later.
              </p>
            </div>
          </div>
        </section>

        <section id="names" className="aa-sec aa-red names">
          <div className="aa-wrap">
            <h2 className="aa-head">Names on the car.</h2>
            <div className="aa-grid names__row">
              <h3 className="aa-name">
                <a href={POST28.href} {...EXT}>
                  {POST28.shortName}
                </a>
              </h3>
              <p>
                Quantico–Buck Keyes Post 28, {POST28.place}, gave $
                {POST28.amount.toLocaleString("en-US")} for the circuit boards, exactly the build
                estimate we sent on September 29. 2026 is the post’s 100th-anniversary year. Thank
                you to Commander Michael Hoff.
              </p>
            </div>
            <div className="aa-grid names__row">
              <h3 className="aa-name names__patch">
                <img src={infantry29Patch} alt="" width={96} height={96} loading="lazy" />
                <span>29th Infantry Division</span>
              </h3>
              <p>
                At John Lyon VFW Post 3150’s request, the car will also carry the division’s patch.
              </p>
            </div>
            <div className="aa-actions names__cta">
              <Link to="/donate" hash="sponsoring" className="aa-btn">
                Put yours on it
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
