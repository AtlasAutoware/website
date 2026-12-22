import { type CSSProperties, useEffect, useRef, useState } from "react";
import data from "@/assets/car/asm.json";
import ground from "@/assets/car/asm-ground.webp";
import { type AssemblyPlayer, createPlayer, layerUrl, PART_COUNT } from "./assembly-gl";
import { NOW } from "@/lib/site";

/*
 * The car comes apart, then each caption puts the next part back.
 *
 * Scrolling only decides which parts should be on. The parts then move on their own clock, one at
 * a time, so a notchy mouse wheel or a fast flick can't make them stutter or run into each other.
 * The drawing itself is in assembly-gl.ts. Without WebGL, or with reduced motion, the finished car
 * is shown and stays put.
 */

const STEPS = [
  {
    title: "Start with a truck.",
    text: "A Traxxas Slash, the 1/10-scale radio-control kind. The green can is the motor.",
    /** How many parts are on the car once this caption is up: motor, battery. */
    parts: 2,
  },
  {
    title: "Add a plank.",
    text: "The deck is birch plywood, cut on a laser. The brown edge is where it burned.",
    parts: 3,
  },
  {
    title: "Add a computer.",
    text: "An NVIDIA Jetson Orin Nano Super. It runs on 25 watts, less than an old light bulb.",
    parts: 4,
  },
  {
    title: "Give it a throttle.",
    text: "The motor controller, a Flipsky FSESC 6.7 Pro, turns the computer’s orders into power for the motor.",
    parts: 6,
  },
  {
    title: "Wire it up.",
    text: "This is the untidy part. In the rebuild, one circuit board that students solder by hand feeds the computer, the sensors and the steering from a single battery.",
    parts: 7,
  },
  {
    title: "Let it see.",
    text: `The camera looks ahead. The lidar looks all the way round, ten times a second. ${NOW.sensors}`,
    parts: PART_COUNT,
  },
];

const pct = (n: number) => `${(n * 100).toFixed(3)}%`;
const box = ([x, y, w, h]: number[]): CSSProperties => ({
  left: pct(x),
  top: pct(y),
  width: pct(w),
  height: pct(h),
});

export function Assembly() {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [near, setNear] = useState(false);
  const [live, setLive] = useState(false);

  // Load the pictures when the section is about a screen and a half away.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (e) => {
        if (e.some((x) => x.isIntersecting)) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "150% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = root.current;
    const cv = canvas.current;
    if (!el || !cv || !near) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const blocks = [...el.querySelectorAll<HTMLElement>(".asm__block")];
    const phone = window.matchMedia("(max-width: 899px)");
    let player: AssemblyPlayer | null = null;
    let stopped = false;
    let on = false;
    let frame = 0;
    let last = 0;
    let q = PART_COUNT;
    let goal = PART_COUNT;
    // On a phone the stage is short: hang the parts a little lower, clear of the header.
    const draw = () => player?.draw(q, phone.matches ? 0.88 : 1);

    /** How many parts should be on the car at this point of the page. */
    const aim = () => {
      const vh = window.innerHeight;
      if (el.getBoundingClientRect().top > vh * 0.35) return PART_COUNT;
      const line = vh * (phone.matches ? 0.86 : 0.64);
      let n = 0;
      blocks.forEach((b, i) => {
        if (b.getBoundingClientRect().top < line) n = STEPS[i].parts;
      });
      return n;
    };
    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;
      const d = goal - q;
      const speed = Math.min(8, Math.max(1.55, Math.abs(d) * 2));
      q = Math.abs(d) <= speed * dt ? goal : q + Math.sign(d) * speed * dt;
      draw();
      frame = q === goal ? 0 : requestAnimationFrame(tick);
    };
    const go = () => {
      if (!player) return;
      goal = aim();
      if (!on) {
        // Nobody is looking: just be there already.
        cancelAnimationFrame(frame);
        frame = 0;
        if (q !== goal) {
          q = goal;
          draw();
        }
      } else if (!frame && q !== goal) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };
    const resize = () => {
      player?.resize();
      draw();
      go();
    };
    const lost = () => {
      stopped = true;
      cancelAnimationFrame(frame);
      player = null;
      setLive(false);
    };
    const io = new IntersectionObserver((e) => {
      on = e[e.length - 1].isIntersecting;
      go();
    });

    const wide = cv.clientWidth * (window.devicePixelRatio || 1);
    createPlayer(cv, wide > 1000 ? "l" : "s", () => stopped).then((p) => {
      if (!p || stopped) return p?.destroy();
      player = p;
      draw();
      setLive(true);
      io.observe(el);
    });
    cv.addEventListener("webglcontextlost", lost);
    window.addEventListener("scroll", go, { passive: true });
    window.addEventListener("resize", resize);
    return () => {
      stopped = true;
      io.disconnect();
      cv.removeEventListener("webglcontextlost", lost);
      window.removeEventListener("scroll", go);
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(frame);
      player?.destroy();
    };
  }, [near]);

  return (
    <section ref={root} className="asm aa-red" aria-label="How the car goes together">
      <div className="aa-wrap asm__cols">
        <div className="asm__text">
          <div className="asm__intro">
            <h2 className="aa-display">Some assembly required.</h2>
            <p className="aa-lead">Here’s how it goes together.</p>
          </div>
          {STEPS.map((s) => (
            <div key={s.title} className="asm__block">
              <h3 className="aa-step">{s.title}</h3>
              <p className="aa-lead">{s.text}</p>
            </div>
          ))}
        </div>
        <div className="asm__pin">
          <div
            className="asm__stage"
            role="img"
            aria-label="Render of the car in layers: the truck, its plywood deck, the computer, the motor controller, the wiring, and the lidar and camera."
          >
            {near ? (
              <>
                <img src={ground} alt="" style={box(data.ground)} />
                <img
                  src={layerUrl(`b${PART_COUNT}`, "s")}
                  srcSet={`${layerUrl(`b${PART_COUNT}`, "s")} 800w, ${layerUrl(`b${PART_COUNT}`, "l")} 1600w`}
                  // Widths are those of the whole stage the picture was cut from.
                  sizes="(max-width: 899px) 110vw, 58vw"
                  alt=""
                  decoding="async"
                  draggable={false}
                  style={{ ...box(data.base), visibility: live ? "hidden" : undefined }}
                />
                <canvas ref={canvas} style={{ visibility: live ? undefined : "hidden" }} />
              </>
            ) : null}
          </div>
          <p className="aa-small asm__note">Render.</p>
        </div>
      </div>
    </section>
  );
}
