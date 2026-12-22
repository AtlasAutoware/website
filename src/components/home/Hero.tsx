import { Link } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { JOIN_URL } from "@/lib/site";
import still1200 from "@/assets/car/hero-1200.webp";
import still1600 from "@/assets/car/hero-1600.webp";
import still2400 from "@/assets/car/hero-2400.webp";

const passes = Object.entries(
  import.meta.glob("/src/assets/car/sweep/*.webp", { eager: true, import: "default" }) as Record<
    string,
    string
  >,
)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, url]) => url);

/** Runs before paint on the home page: the room starts dark only if the lights can come on. */
export const LIGHTS_SCRIPT = `try{if(location.pathname==="/"&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&!(navigator.connection&&navigator.connection.saveData))document.documentElement.classList.add("lights-off")}catch(e){}`;

const SWEEP = 1250;
const ROOM = 750;

/**
 * Lights on. One strip light was rendered at a row of positions from tail to nose; each picture
 * holds only the light that strip adds, so the page can add them up and move the light by fading
 * from one to the next. The last frame is the finished still.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);
  const layer = useRef<HTMLDivElement>(null);
  const still = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains("lights-off")) return;
    let cancelled = false;
    let frame = 0;
    const strips = passes.map((src) => {
      const i = new Image();
      i.src = src;
      i.alt = "";
      return i;
    });
    const wait = (ms: number) => new Promise<"late">((r) => setTimeout(() => r("late"), ms));
    const ready = (i: HTMLImageElement | null) => (i ? i.decode().catch(() => {}) : null);

    const roomUp = () => {
      html.classList.remove("lights-off");
      html.classList.add("lights-up");
      // The strip dims as the room lights take over, so nothing burns out.
      layer.current?.animate({ opacity: [1, 0] }, { duration: 420, fill: "forwards" });
      setTimeout(() => {
        html.classList.remove("lights-up");
        layer.current?.replaceChildren();
      }, ROOM + 80);
    };

    (async () => {
      const got = await Promise.race([
        Promise.all([...strips, still.current].map(ready)).then(() => "ready" as const),
        wait(1400),
      ]);
      if (cancelled) return;
      if (got === "late" || !layer.current) {
        await Promise.race([ready(still.current), wait(2500)]);
        if (!cancelled) roomUp();
        return;
      }
      layer.current.replaceChildren(...strips);
      const n = strips.length;
      const t0 = performance.now() + 120;
      let up = false;
      const tick = (now: number) => {
        if (cancelled) return;
        const t = Math.min(1, Math.max(0, (now - t0) / SWEEP));
        const e = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
        const pos = -0.8 + e * (n + 0.6);
        strips.forEach((s, i) => {
          const d = Math.abs(pos - i);
          s.style.opacity = d < 1 ? String(Math.cos((d * Math.PI) / 2) ** 2) : "0";
        });
        if (!up && t > 0.82) {
          up = true;
          roomUp();
        }
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    })();

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      html.classList.remove("lights-off", "lights-up");
    };
  }, []);

  return (
    <section ref={root} className="hero aa-red" aria-labelledby="hero-title">
      <div className="hero__pic">
        <img
          ref={still}
          className="hero__still"
          src={still1600}
          srcSet={`${still1200} 1200w, ${still1600} 1600w, ${still2400} 2400w`}
          sizes="(max-width: 899px) 150vw, 100vw"
          width={2400}
          height={1500}
          alt="Render of the car, a small off-road truck with a plywood deck, a computer, a camera and a lidar, in front of the figures 1/10 cut from the same plywood."
          fetchPriority="high"
          decoding="async"
        />
        <div ref={layer} className="hero__sweep" aria-hidden="true" />
      </div>
      <div className="aa-wrap hero__in">
        <h1 id="hero-title" className="aa-display">
          One tenth the size.
        </h1>
        <div className="hero__foot">
          <p className="hero__pitch">
            A self-driving race car, built by about 20 high school students in Fairfax, Virginia.
          </p>
          <div className="aa-actions">
            <Link to="/donate" hash="sponsoring" className="aa-btn">
              Sponsor the car
            </Link>
            <a href={JOIN_URL} className="aa-link aa-link--strong" rel="noopener noreferrer">
              Join the team
            </a>
          </div>
        </div>
        <p className="aa-small hero__note">This is a render. The real one is further down.</p>
      </div>
    </section>
  );
}
