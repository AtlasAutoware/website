import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { NOW } from "@/lib/site";

const DECIDE = 1.84;

/** 100 milliseconds, drawn as a birch ruler. The car's computer is done after the red part. */
function Ruler() {
  const ref = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      (e) => {
        if (e.some((x) => x.isIntersecting)) {
          setRun(true);
          io.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <figure className="ruler">
      <div
        ref={ref}
        className={`ruler__board${run ? " is-running" : ""}`}
        style={{ "--done": `${DECIDE}%` } as CSSProperties}
        role="img"
        aria-label="A ruler of 100 milliseconds, to scale. The first 1.84 are red: that is how long the car’s computer takes to decide."
      >
        <svg
          className="ruler__marks"
          viewBox="0 0 1000 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {Array.from({ length: 99 }, (_, i) => i + 1).map((n) => (
            <line
              key={n}
              x1={n * 10}
              x2={n * 10}
              y1={0}
              y2={n % 10 === 0 ? 46 : n % 5 === 0 ? 34 : 21}
              className={n % 2 ? "odd" : undefined}
            />
          ))}
        </svg>
        {[10, 20, 30, 40, 50, 60, 70, 80, 90].map((n) => (
          <span
            key={n}
            className={`ruler__n${n % 20 ? " odd" : ""}`}
            style={{ left: `${n}%` }}
            aria-hidden="true"
          >
            {n}
          </span>
        ))}
        <i className="ruler__done" />
        <i className="ruler__line" />
      </div>
      <figcaption className="aa-small ruler__cap">
        <span>
          <strong>1.84 ms</strong> to decide
        </span>
        <span>100 ms until it has to decide again</span>
      </figcaption>
    </figure>
  );
}

export function StudentDriver() {
  return (
    <section className="aa-sec aa-white">
      <div className="aa-wrap">
        <h2 className="aa-head">Student driver.</h2>
        <div className="aa-grid learn__text">
          <p>{NOW.driving}</p>
          <p>
            Ten times a second it has to pick a speed and a steering angle, so it gets 100
            milliseconds each time. On the car’s own computer it needs {DECIDE}. The ruler is to
            scale.
          </p>
        </div>
        <Ruler />
        <p className="learn__more">
          <Link to="/the-car" className="aa-link aa-link--strong">
            See how it works
          </Link>
        </p>
      </div>
    </section>
  );
}
