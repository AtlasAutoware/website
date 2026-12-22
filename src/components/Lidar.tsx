import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from "react";
import above from "@/assets/car/above-m.webp";

/*
 * What a lidar gives the car: 720 distances per turn and nothing else. The track is made up and
 * the car stands still. The scan is worked out ray by ray against the walls and the cone, so the
 * gap behind the cone is real: the car can't see through it. One turn takes a second here; the
 * real one takes a tenth of that.
 *
 * World units are metres, with the car's centre at (0, 0), its nose toward +x and y pointing down.
 */

type P = [number, number];

const RAYS = 720;
const TURNS = 3;
const LIDAR_X = 0.14;
const CONE_R = 0.072;
const CAR = { len: 0.675, img: 900 / 520 };

const arc = (cx: number, cy: number, r: number, a0: number, a1: number, n = 22): P[] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const a = a0 + ((a1 - a0) * i) / n;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  });

// Two walls of one bend: in from the left, away up the right-hand side.
const INNER: P[] = [
  [-0.72, -0.5],
  [0.2, -0.5],
  ...arc(0.2, -1.02, 0.52, Math.PI / 2, 0.06),
  [0.72, -2.4],
];
const OUTER: P[] = [
  [-0.72, 0.5],
  [0.72, 0.5],
  ...arc(0.72, -0.42, 0.92, Math.PI / 2, 0),
  [1.64, -2.4],
];

type Seg = [number, number, number, number];
const SEGS: Seg[] = [INNER, OUTER].flatMap((wall) =>
  wall.slice(1).map((p, i): Seg => [wall[i][0], wall[i][1], p[0], p[1]]),
);

/** Distance along a ray from the lidar to the first thing it hits, or 0 for nothing in range. */
function cast(angle: number, cone: P): number {
  const dx = Math.cos(angle);
  const dy = Math.sin(angle);
  let best = 6;
  for (const [x1, y1, x2, y2] of SEGS) {
    const ex = x2 - x1;
    const ey = y2 - y1;
    const den = dx * ey - dy * ex;
    if (Math.abs(den) < 1e-9) continue;
    const qx = x1 - LIDAR_X;
    const t = (qx * ey - y1 * ex) / den;
    const u = (qx * dy - y1 * dx) / den;
    if (t > 0 && t < best && u >= 0 && u <= 1) best = t;
  }
  const cx = cone[0] - LIDAR_X;
  const cy = cone[1];
  const b = cx * dx + cy * dy;
  const c = cx * cx + cy * cy - CONE_R * CONE_R;
  const disc = b * b - c;
  if (disc > 0) {
    const t = b - Math.sqrt(disc);
    if (t > 0 && t < best) best = t;
  }
  return best < 6 ? best : 0;
}

/** Repeatable noise of about one percent, so a held scan doesn't shimmer. */
const noise = Float32Array.from({ length: RAYS }, (_, i) => {
  const s = Math.sin(i * 127.1) * 43758.5453;
  return (s - Math.floor(s) - 0.5) * 0.022;
});

export function Lidar({ children }: { children: ReactNode }) {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const car = useRef<HTMLImageElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const cone = useRef<P>([0.78, -0.1]);
  const view = useRef({ ox: 0, oy: 0, s: 300, r: 2.2 });
  const scan = useRef(new Float32Array(RAYS));
  const state = useRef({ ray: 0, left: 0, frame: 0, last: 0, calm: false });
  const [said, setSaid] = useState("");

  const draw = useCallback((ray: number | null) => {
    const el = canvas.current;
    const g = el?.getContext("2d");
    if (!el || !g) return;
    const { ox, oy, s, r } = view.current;
    const d = el.width / el.clientWidth;
    g.setTransform(d, 0, 0, d, 0, 0);
    g.clearRect(0, 0, el.clientWidth, el.clientHeight);
    const lx = ox + LIDAR_X * s;
    if (ray !== null) {
      const a = (ray / RAYS) * Math.PI * 2;
      const t = scan.current[ray] || 3;
      g.strokeStyle = "rgba(255,255,255,.6)";
      g.lineWidth = 1.5;
      g.beginPath();
      g.moveTo(lx, oy);
      g.lineTo(lx + Math.cos(a) * t * s, oy + Math.sin(a) * t * s);
      g.stroke();
    }
    g.fillStyle = "#fff";
    g.beginPath();
    for (let i = 0; i < RAYS; i++) {
      const t = scan.current[i];
      if (!t) continue;
      const a = (i / RAYS) * Math.PI * 2;
      const x = lx + Math.cos(a) * t * s;
      const y = oy + Math.sin(a) * t * s;
      g.moveTo(x + r, y);
      g.arc(x, y, r, 0, Math.PI * 2);
    }
    g.fill();
  }, []);

  const measure = useCallback((i: number) => {
    const t = cast((i / RAYS) * Math.PI * 2, cone.current);
    scan.current[i] = t ? t * (1 + noise[i]) : 0;
  }, []);

  const place = useCallback(() => {
    const { ox, oy, s } = view.current;
    const [x, y] = cone.current;
    if (button.current) {
      button.current.style.transform = `translate(${ox + x * s}px, ${oy + y * s}px) translate(-50%, -50%)`;
      button.current.style.visibility = "visible";
    }
    if (car.current) {
      const w = CAR.len * s;
      car.current.style.width = `${w}px`;
      car.current.style.transform = `translate(${ox - w / 2}px, ${oy - w / CAR.img / 2}px)`;
      car.current.style.visibility = "visible";
    }
  }, []);

  const spin = useCallback(
    (turns = TURNS) => {
      const st = state.current;
      if (st.calm) {
        for (let i = 0; i < RAYS; i++) measure(i);
        draw(null);
        return;
      }
      st.left = turns * RAYS;
      if (st.frame) return;
      st.last = performance.now();
      const step = (now: number) => {
        const n = Math.min(st.left, Math.max(1, Math.round(((now - st.last) / 1000) * RAYS)));
        st.last = now;
        for (let i = 0; i < n; i++) {
          st.ray = (st.ray + 1) % RAYS;
          measure(st.ray);
        }
        st.left -= n;
        draw(st.left > 0 ? st.ray : null);
        st.frame = st.left > 0 ? requestAnimationFrame(step) : 0;
      };
      st.frame = requestAnimationFrame(step);
    },
    [draw, measure],
  );

  useEffect(() => {
    const el = root.current;
    const cv = canvas.current;
    if (!el || !cv) return;
    const st = state.current;
    st.calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const size = () => {
      const w = cv.clientWidth;
      const h = cv.clientHeight;
      const d = Math.min(2, window.devicePixelRatio || 1);
      cv.width = Math.round(w * d);
      cv.height = Math.round(h * d);
      view.current =
        window.innerWidth >= 900
          ? { ox: w * 0.535, oy: h * 0.665, s: Math.min(w * 0.232, h * 0.42), r: 2.2 }
          : { ox: w * 0.3, oy: h * 0.72, s: w * 0.4, r: 1.5 };
      place();
      draw(null);
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(cv);
    const io = new IntersectionObserver(
      (e) => {
        if (e.some((x) => x.isIntersecting)) {
          spin();
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(cv);
    return () => {
      ro.disconnect();
      io.disconnect();
      cancelAnimationFrame(st.frame);
      st.frame = 0;
    };
  }, [draw, place, spin]);

  /** Keep the cone on the track and off the car. */
  const moveTo = (x: number, y: number) => {
    let nx = Math.min(1.5, Math.max(-0.62, x));
    let ny = Math.min(0.4, Math.max(-1.7, y));
    if (nx < 0.62) ny = Math.max(ny, -0.4);
    else if (ny < -0.4) nx = Math.max(nx, 0.82);
    const corner = Math.hypot(nx - 0.72, ny + 0.42);
    if (nx > 0.72 && ny > -0.42 && corner > 0.82) {
      nx = 0.72 + ((nx - 0.72) * 0.82) / corner;
      ny = -0.42 + ((ny + 0.42) * 0.82) / corner;
    }
    if (Math.abs(nx) < 0.47 && Math.abs(ny) < 0.3) nx = nx < 0 ? -0.47 : 0.47;
    cone.current = [nx, ny];
    place();
    spin();
  };

  const onDrag = (e: PointerEvent<HTMLButtonElement>) => {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const r = canvas.current?.getBoundingClientRect();
    if (!r) return;
    const { ox, oy, s } = view.current;
    moveTo((e.clientX - r.left - ox) / s, (e.clientY - r.top - oy) / s);
  };

  const onKey = (e: KeyboardEvent) => {
    const by: Record<string, P> = {
      ArrowLeft: [-0.05, 0],
      ArrowRight: [0.05, 0],
      ArrowUp: [0, -0.05],
      ArrowDown: [0, 0.05],
    };
    const d = by[e.key];
    if (!d) return;
    e.preventDefault();
    moveTo(cone.current[0] + d[0], cone.current[1] + d[1]);
    const [x, y] = cone.current;
    const hidden = scanHidden(cone.current);
    setSaid(
      `Cone ${Math.round(Math.hypot(x - LIDAR_X, y) * 100)} centimeters from the lidar. It blocks ${hidden} of 720 readings.`,
    );
  };

  return (
    <section ref={root} className="lidar aa-red">
      <div className="aa-wrap lidar__text">{children}</div>
      <div className="lidar__stage">
        <canvas ref={canvas} aria-hidden="true" />
        <img ref={car} src={above} alt="" className="lidar__car" draggable={false} />
        <button
          ref={button}
          type="button"
          className="lidar__cone"
          aria-label="Traffic cone. Use the arrow keys to move it."
          onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)}
          onPointerMove={onDrag}
          onKeyDown={onKey}
        />
      </div>
      <span className="sr-only" aria-live="polite">
        {said}
      </span>
      <p className="aa-wrap aa-small lidar__note">
        Simulated in your browser. We made the track up.
      </p>
    </section>
  );
}

/** How many of the 720 rays end on the cone. */
function scanHidden(cone: P): number {
  const away: P = [99, 99];
  let n = 0;
  for (let i = 0; i < RAYS; i++) {
    const a = (i / RAYS) * Math.PI * 2;
    if (cast(a, cone) !== cast(a, away)) n++;
  }
  return n;
}
