import { useEffect, useRef, useState } from "react";
import parts from "@/assets/car/parts.json";
import { NOW } from "@/lib/site";

/*
 * The car comes apart, then the visitor puts it back together by scrolling.
 *
 * Every picture here was rendered from one fixed camera with no perspective, so a part that is
 * lifted off the car is the same picture moved straight up. "Loose" parts are drawn once and moved
 * with a transform; "bases" are the car after each step, with the real contact shadows in place.
 * When a part touches down the next base fades in under it and the loose copy goes away.
 */

const files = import.meta.glob("/src/assets/car/parts/*.webp", {
  eager: true,
  import: "default",
}) as Record<string, string>;
const url = (name: string, size: "l" | "s") =>
  Object.entries(files).find(([k]) => k.endsWith(`/${name}-${size}.webp`))?.[1] ?? "";

type Box = { x: number; y: number; w: number; h: number };
type Loose = Box & {
  name: string;
  /** How far the part hangs above its place, as a share of the stage height. */
  lift: number;
  /** Sideways drift while it hangs, as shares of the stage width and height. */
  sx: number;
  sy: number;
  /** The caption it lands with, from 1. */
  step: number;
};
type Base = Box & { name: string };

const loose = parts.loose as Loose[];
const bases = parts.bases as Base[];
const pct = (n: number) => `${(n * 100).toFixed(3)}%`;
const box = (b: Box) => ({ left: pct(b.x), top: pct(b.y), width: pct(b.w), height: pct(b.h) });

const STEPS = [
  {
    title: "Start with a truck.",
    text: "A Traxxas Slash, the 1/10-scale radio-control kind. The green can is the motor.",
  },
  {
    title: "Add a plank.",
    text: "The deck is birch plywood, cut on a laser. The brown edge is where it burned.",
  },
  {
    title: "Add a computer.",
    text: "An NVIDIA Jetson Orin Nano Super. It runs on 25 watts, less than an old light bulb.",
  },
  {
    title: "Give it a throttle.",
    text: "The motor controller, a Flipsky FSESC 6.7 Pro, turns the computer’s orders into power for the motor.",
  },
  {
    title: "Wire it up.",
    text: "This is the untidy part. In the rebuild, one circuit board that students solder by hand feeds the computer, the sensors and the steering from a single battery.",
  },
  {
    title: "Let it see.",
    text: `The camera looks ahead. The lidar looks all the way round, ten times a second. ${NOW.sensors}`,
  },
];

const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const smooth = (v: number) => v * v * (3 - 2 * v);

function Part({ name, b, className = "" }: { name: string; b: Box; className?: string }) {
  return (
    <img
      src={url(name, "s")}
      srcSet={`${url(name, "s")} 800w, ${url(name, "l")} 1600w`}
      // Widths are those of the whole stage the part was cut from, not of the file itself.
      sizes="(max-width: 899px) 110vw, 58vw"
      alt=""
      decoding="async"
      className={className}
      style={box(b)}
      data-part={name}
      draggable={false}
    />
  );
}

export function Assembly() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [still, setStill] = useState(false);

  // Load the pictures when the section is about a screen and a half away.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setStill(true);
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
    const st = stage.current;
    if (!el || !st || !near || still) return;
    const imgs = new Map<string, HTMLImageElement>();
    st.querySelectorAll<HTMLImageElement>("[data-part]").forEach((i) => {
      imgs.set(i.dataset.part ?? "", i);
      i.decode?.().catch(() => {});
    });
    const blocks = [...el.querySelectorAll<HTMLElement>(".asm__block")];
    let frame = 0;
    let shown = -1;
    let on = false;
    // Lift of every part, eased toward where the scroll says it should be.
    const at = new Float32Array(loose.length).fill(0);
    let settled = false;

    const targets = () => {
      const vh = window.innerHeight;
      const open = clamp((64 - el.getBoundingClientRect().top) / (vh * 0.35));
      const land = blocks.map((b) => {
        const t = b.getBoundingClientRect().top / vh;
        return clamp((0.75 - t) / 0.45);
      });
      return loose.map((p) => smooth(open) * (1 - smooth(land[p.step - 1] ?? 0)));
    };

    const paint = () => {
      const want = targets();
      let moving = false;
      loose.forEach((p, i) => {
        const d = want[i] - at[i];
        if (Math.abs(d) > 0.0004) {
          at[i] += settled ? d * 0.24 : d;
          moving = true;
        } else at[i] = want[i];
      });
      settled = true;
      const H = st.clientHeight;
      const W = st.clientWidth;
      // How many steps are finished: the first step with a part still in the air stops the count.
      let done = STEPS.length;
      loose.forEach((p, i) => {
        if (at[i] > 0.004) done = Math.min(done, p.step - 1);
      });
      if (done !== shown) {
        shown = done;
        bases.forEach((b, k) => imgs.get(b.name)?.classList.toggle("is-on", k <= done));
      }
      loose.forEach((p, i) => {
        const img = imgs.get(p.name);
        if (!img) return;
        // The loose picture is drawn where the part hangs, so "seated" is a move down.
        const dx = at[i] * p.sx * W;
        const dy = ((1 - at[i]) * p.lift + at[i] * p.sy) * H;
        img.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`;
        img.classList.toggle("is-off", p.step <= done);
      });
      frame = on && moving ? requestAnimationFrame(paint) : 0;
    };
    const kick = () => {
      if (on && !frame) frame = requestAnimationFrame(paint);
    };
    const io = new IntersectionObserver((e) => {
      on = e.some((x) => x.isIntersecting);
      kick();
    });
    io.observe(el);
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick);
    paint();
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", kick);
      cancelAnimationFrame(frame);
    };
  }, [near, still]);

  return (
    <section
      ref={root}
      className={`asm aa-red ${still ? "asm--still" : ""}`}
      aria-label="How the car goes together"
    >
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
            ref={stage}
            className="asm__stage"
            role="img"
            aria-label="Render of the car in layers: the truck, its plywood deck, the computer, the motor controller, the wiring, and the lidar and camera."
          >
            {near ? (
              <>
                <img
                  src={url("ground", "s")}
                  alt=""
                  className="asm__ground"
                  style={box(parts.ground)}
                />
                {bases.map((b, i) => (
                  <Part
                    key={b.name}
                    name={b.name}
                    b={b}
                    className={`asm__base${i === 0 ? " is-on" : ""}`}
                  />
                ))}
                {loose.map((p) => (
                  <Part key={p.name} name={p.name} b={p} className="asm__loose" />
                ))}
              </>
            ) : null}
          </div>
          <p className="aa-small asm__note">Render.</p>
        </div>
      </div>
    </section>
  );
}
